export interface PRDSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'Strategic' | 'Architecture' | 'Database' | 'API' | 'Security' | 'Operations';
  content: string;
  codeSnippets?: {
    language: string;
    filename: string;
    code: string;
    description: string;
  }[];
}

export const PRD_METADATA = {
  version: '1.0.0-PROD',
  documentTitle: 'ReBuy AI — Product Requirements Document (PRD) & Technical Architecture Blueprint',
  status: 'Approved / Ready for Engineering',
  author: 'Lead SaaS Architect & Chief AI Officer',
  targetMarket: 'Bangladesh & Global E-Commerce / Retail SME Ecosystem',
  lastUpdated: 'August 2026',
};

export const PRD_SECTIONS: PRDSection[] = [
  {
    id: 'executive-summary',
    number: '1.0',
    title: 'Executive Summary & Business Promise',
    subtitle: 'Core Mission, Five Essential Questions & Incremental Revenue Objective',
    category: 'Strategic',
    content: `### 1.1 Core Mission Statement
**ReBuy AI** is an enterprise-grade, multi-tenant AI Customer Retention, CRM, Marketing Automation, and Loyalty SaaS platform engineered specifically to solve the biggest vulnerability of modern commerce: **the skyrocketing cost of customer acquisition (CAC) and customer churn**.

The central business promise is:
> **"TURN EXISTING CUSTOMERS INTO REPEAT REVENUE."**

Rather than treating marketing as vanity metrics (messages delivered, raw clicks, or notifications pushed), ReBuy AI anchors all intelligence and automation around one primary commercial KPI:
$$\\text{Net Incremental Recovered Revenue} = \\text{Attributed Campaign Revenue} - \\text{Total Campaign & Offer Costs}$$

### 1.2 The Five Essential Questions
ReBuy AI answers five high-stakes questions for retail & e-commerce operators in real time:
1. **Which customers are most valuable?** (Dynamic RFM Scoring & Customer Lifetime Value (CLV) ranking)
2. **Which customers are likely to stop purchasing?** (Churn risk probabilities with AI explainability factors)
3. **Which customers are ready to buy again right now?** (Purchase propensity modeling & replenishment cycle forecasting)
4. **What exact product or offer should each customer receive?** (Profit-constrained cross-sell recommendations & personalized discount optimization)
5. **How much net incremental revenue did ReBuy AI generate?** (Controlled A/B attribution vs baseline organic repeat rates)

### 1.3 Target Verticals
Engineered for rapid integration with Shopify, WooCommerce, POS, and conversational social commerce (Facebook/WhatsApp stores) across:
- **Fashion & Apparel** (Seasonal Eid collections, wedding seasons, cross-selling accessories)
- **Cosmetics & Skincare** (Replenishment alerts for serums, cleansers, and cosmetics based on usage cycles)
- **Electronics & Mobile Accessories** (Warranty expirations, accessory upgrades, device life cycles)
- **Restaurants & Cafes** (Dine-in loyalty, off-peak discount triggers, weekend visit boosts)
- **Grocery & Daily Essentials** (Weekly recurring grocery basket triggers)
- **Salons & Wellness Spas** (Routine appointment re-engagement)`
  },
  {
    id: 'personas-and-rbac',
    number: '2.0',
    title: 'User Personas & Role-Based Access Control (RBAC)',
    subtitle: 'Multi-Tenant Isolation, Enterprise Permissions & Security Boundaries',
    category: 'Security',
    content: `### 2.1 Multi-Tenant Role Matrix
ReBuy AI enforces strict multi-tenant data isolation and role-based permissions at both API gateway and PostgreSQL Row-Level Security (RLS) layers.

| Role | Scope | Key Permissions | Restrictions |
| :--- | :--- | :--- | :--- |
| **Super Admin** | Platform-wide | System health, billing, tenant provisioning, global LLM rate limits | No unencrypted access to tenant customer PII |
| **Business Owner** | Single Tenant | Full administrative control, API keys, bank/payout config, billing plan | Restricted to owned tenant database partition |
| **Business Admin** | Single Tenant | User management, campaign approvals, integration setup, export reports | Cannot delete tenant workspace |
| **Marketing Manager** | Single Tenant | Create/launch campaigns, edit AI prompts, configure RFM thresholds | Cannot modify billing or export raw PII without approval |
| **Sales Staff / POS** | Single Tenant | View customer points, redeem coupons, process loyalty QR codes | No access to marketing budgets or full customer DB exports |
| **Customer** | End-User | View personal points balance, redeem rewards, browse personalized feed | Isolated to personal customer profile |`,
    codeSnippets: [
      {
        language: 'typescript',
        filename: 'src/middleware/rbac.guard.ts',
        description: 'Tenant-aware RBAC Enforcement Middleware',
        code: `import { Request, Response, NextFunction } from 'express';

export type UserRole = 'super_admin' | 'business_owner' | 'business_admin' | 'marketing_manager' | 'sales_staff' | 'customer';

export interface AuthenticatedUser {
  userId: string;
  tenantId: string;
  role: UserRole;
  permissions: string[];
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as AuthenticatedUser;
    if (!user) {
      return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    }
    
    // Super admin bypass for platform-level operations
    if (user.role === 'super_admin') return next();

    // Verify tenant match
    const targetTenant = req.params.tenantId || req.headers['x-tenant-id'];
    if (targetTenant && targetTenant !== user.tenantId) {
      return res.status(403).json({ success: false, error: { code: 'TENANT_VIOLATION', message: 'Cross-tenant access forbidden' } });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ success: false, error: { code: 'INSUFFICIENT_PERMISSIONS', message: 'Action not permitted for this role' } });
    }

    next();
  };
}`
      }
    ]
  },
  {
    id: 'rfm-ai-math',
    number: '3.0',
    title: 'Mathematical Models: RFM Intelligence & Churn AI',
    subtitle: 'Mathematical Formulations, Quintile Scoring & Churn Propensity Functions',
    category: 'Architecture',
    content: `### 3.1 RFM Mathematical Framework
Customer transactions are ingested and scored on three independent dimensions scaled $1-5$:
- **Recency ($R$)**: Time elapsed since the most recent purchase date $t_{\\text{last}}$.
  $$R_{\\text{score}} = f_{\\text{quintile}}(\\Delta t = t_{\\text{now}} - t_{\\text{last}})$$
- **Frequency ($F$)**: Total number of completed orders $N_{\\text{orders}}$ over customer lifecycle.
  $$F_{\\text{score}} = f_{\\text{quintile}}(N_{\\text{orders}})$$
- **Monetary ($M$)**: Total spend amount $\\sum \\text{Amount}$ across all validated transactions.
  $$M_{\\text{score}} = f_{\\text{quintile}}(\\text{TotalSpent})$$

#### Segment Classification Logic
| Segment | Criteria (R, F, M) | Retention Strategy |
| :--- | :--- | :--- |
| **Champions / VIP** | $R \\in [4,5], F \\in [4,5], M \\in [4,5]$ | Early access, VIP loyalty perks, zero heavy discounts needed |
| **Loyal Customers** | $R \\in [3,5], F \\in [3,4], M \\in [3,5]$ | Cross-sell related products, loyalty point multiplier |
| **Potential VIP** | $R \\in [4,5], F \\in [1,2], M \\in [3,5]$ | Upsell higher basket items, brand affinity campaigns |
| **New Customers** | $R \\in [4,5], F = 1, M \\in [1,3]$ | Onboarding sequence, second purchase discount coupon within 14 days |
| **At Risk** | $R \\in [1,2], F \\in [3,5], M \\in [3,5]$ | Personalized win-back SMS/WhatsApp with 15% discount & personalized hero product |
| **Dormant** | $R \\in [1,2], F \\in [1,2], M \\in [1,3]$ | Low-cost email campaign, survey for churn feedback |
| **Lost** | $R = 1, F = 1, M = 1$ | Suppress from high-cost SMS to protect ROI |

### 3.2 AI Churn Probability & Explainability
Churn probability is modeled via supervised Logistic Regression / Gradient Boosted Trees trained on transactional behavior:
$$P(\\text{Churn}_i) = \\sigma\\left(\\beta_0 + \\beta_1 \\frac{\\Delta t_i}{\\mu_{\\text{interval}, i}} + \\beta_2 (\\Delta \\text{AOV}_i) + \\beta_3 (1 - \\text{EngagementRate}_i)\\right)$$

Every high-risk score is matched with human-readable **Explainability Vectors**:
- *Factor 1:* Last purchase occurred $92$ days ago (Normal interval is $31$ days)
- *Factor 2:* Average order value declined from $৳3,800$ to $৳1,200$
- *Factor 3:* Ignored previous promotional SMS without opening`,
    codeSnippets: [
      {
        language: 'typescript',
        filename: 'src/services/rfmEngine.ts',
        description: 'Deterministic RFM Quintile Scoring Engine',
        code: `export function calculateRFMScore(
  daysSinceLastPurchase: number,
  orderCount: number,
  totalSpent: number
): { r: number; f: number; m: number; combined: string; segment: string } {
  // Recency Scoring (Lower days = higher score)
  let r = 1;
  if (daysSinceLastPurchase <= 14) r = 5;
  else if (daysSinceLastPurchase <= 30) r = 4;
  else if (daysSinceLastPurchase <= 60) r = 3;
  else if (daysSinceLastPurchase <= 120) r = 2;

  // Frequency Scoring
  let f = 1;
  if (orderCount >= 8) f = 5;
  else if (orderCount >= 5) f = 4;
  else if (orderCount >= 3) f = 3;
  else if (orderCount >= 2) f = 2;

  // Monetary Scoring (Based on BDT / USD baseline distributions)
  let m = 1;
  if (totalSpent >= 25000) m = 5;
  else if (totalSpent >= 12000) m = 4;
  else if (totalSpent >= 5000) m = 3;
  else if (totalSpent >= 2000) m = 2;

  const combined = \`\${r}\${f}\${m}\`;

  let segment = 'Regular';
  if (r >= 4 && f >= 4 && m >= 4) segment = 'VIP';
  else if (r >= 3 && f >= 3) segment = 'Loyal';
  else if (r >= 4 && f <= 2 && m >= 3) segment = 'Potential VIP';
  else if (r >= 4 && f === 1) segment = 'New';
  else if (r <= 2 && f >= 3 && m >= 3) segment = 'At Risk';
  else if (r <= 2 && f <= 2) segment = 'Dormant';
  else if (r === 1 && f === 1) segment = 'Lost';

  return { r, f, m, combined, segment };
}`
      }
    ]
  },
  {
    id: 'api-specifications',
    number: '4.0',
    title: 'Complete REST API Specification',
    subtitle: 'Contract Definitions, Schemas, Request Payloads & Response Structures',
    category: 'API',
    content: `### 4.1 REST API Endpoint Catalogue
All endpoints are versioned under \`/api/v1\` with standardized JSON envelope payloads, request tracing IDs, rate limit headers, and idempotency key support.

#### Authentication & IAM
- \`POST /api/v1/auth/register\` — Multi-tenant merchant registration
- \`POST /api/v1/auth/login\` — OAuth2 / JWT login with token rotation
- \`POST /api/v1/auth/refresh\` — Refresh access token
- \`POST /api/v1/auth/2fa/verify\` — Two-factor verification
- \`GET  /api/v1/auth/me\` — Active session profile and RBAC permissions

#### Customer CRM & RFM Intelligence
- \`GET  /api/v1/tenants/:tenantId/customers\` — Paginated customer list with RFM filter, search, & tags
- \`GET  /api/v1/tenants/:tenantId/customers/:id\` — Customer 360 profile, purchase timeline & churn factors
- \`POST /api/v1/tenants/:tenantId/customers/import-csv\` — Batch CSV import with validation & duplicate check
- \`POST /api/v1/tenants/:tenantId/customers/recalculate-rfm\` — Trigger tenant-wide RFM batch update

#### AI & Campaign Engine
- \`POST /api/v1/tenants/:tenantId/ai/generate-copy\` — Multilingual (Bengali/English) campaign copy generation
- \`POST /api/v1/tenants/:tenantId/ai/recommend-products\` — Item-to-item and user-to-item recommendation scoring
- \`POST /api/v1/tenants/:tenantId/campaigns\` — Create multi-channel targeted campaign
- \`POST /api/v1/tenants/:tenantId/campaigns/:id/dispatch\` — Asynchronous campaign execution via Redis queue

#### Loyalty Ledger & Rewards
- \`GET  /api/v1/tenants/:tenantId/loyalty/ledger\` — Tamper-evident loyalty transaction ledger
- \`POST /api/v1/tenants/:tenantId/loyalty/adjust\` — Transactional points credit/debit with ledger entry
- \`POST /api/v1/tenants/:tenantId/loyalty/redeem-coupon\` — Redeem reward points for discount code

#### Shopify & Omnichannel Webhooks
- \`POST /api/v1/webhooks/shopify/orders-create\` — Ingest real-time order & recalculate RFM
- \`POST /api/v1/webhooks/shopify/customers-update\` — Sync customer contact changes
- \`GET  /api/v1/tenants/:tenantId/analytics/attribution\` — Incremental revenue ROI analytics`,
    codeSnippets: [
      {
        language: 'json',
        filename: 'api-response-schema.json',
        description: 'Standardized ReBuy AI API Response Envelope',
        code: `{
  "success": true,
  "data": {
    "customerId": "cust_8829104",
    "name": "Tanvir Ahmed",
    "segment": "At Risk",
    "churnProbability": 0.84,
    "loyaltyBalance": 450,
    "lastPurchaseDate": "2026-05-12T10:30:00Z",
    "daysSinceLastPurchase": 97,
    "aiExplainability": {
      "churnFactors": [
        "Days inactive (97d) exceeds 2.8x average buying frequency (34d)",
        "Abandoned cart 14 days ago without completion"
      ],
      "recommendedAction": "Send 15% personalized recovery coupon via WhatsApp",
      "recommendedProduct": "Premium Silk Panjabi - Navy Blue"
    }
  },
  "meta": {
    "requestId": "req_01j7b8q8v3m1",
    "timestamp": "2026-08-17T16:15:00Z",
    "processingTimeMs": 14.2
  }
}`
      }
    ]
  },
  {
    id: 'database-and-indexing',
    number: '5.0',
    title: 'Database Schema, Indexing & Sharding Architecture',
    subtitle: 'PostgreSQL RLS Schemas, MongoDB Collections, Compound Indexes & Sharding Keys',
    category: 'Database',
    content: `### 5.1 Hybrid Database Architecture
ReBuy AI employs a battle-tested hybrid polyglot persistence model:
1. **PostgreSQL 16 with Row-Level Security (RLS)**: Core relational entity management (Tenants, Users, Products, Loyalty Ledger, Billing, Audit Logs) demanding strict ACID guarantees.
2. **MongoDB 7.0 Sharded Cluster**: High-throughput event lake, clickstream, webhook ingress, webhook replay logs, and fast denormalized RFM profile snapshots.

### 5.2 MongoDB Indexing Strategy
To guarantee sub-15ms p99 query latency under 100M+ customer profiles and 1B+ order items, strict compound indexing is enforced:

- **Equality, Sort, Range (ESR) Rule**: In all compound indexes, equality filters (e.g. \`tenant_id\`) precede sort fields (e.g. \`last_purchase_date\`), which precede range queries (\`churn_probability\`).
- **Covered Queries**: Project only indexed fields (\`_id: 0, customer_id: 1, segment: 1, total_spent: 1\`) to avoid loading documents from RAM/Disk.
- **TTL Indexes**: Auto-expire ephemeral audit webhook logs after 90 days (\`expireAfterSeconds: 7776000\`).

### 5.3 Sharding Strategy for High Scalability
- **Shard Key**: Compound Hashed Shard Key: \`{ tenant_id: 1, customer_id: "hashed" }\`
  - *Advantage:* Guarantees that all queries scoped to a single tenant route to the relevant shard without cluster-wide scatter-gather broadcast overhead, while distributing write spikes across multiple shards.`,
    codeSnippets: [
      {
        language: 'javascript',
        filename: 'mongo-indexes-and-sharding.js',
        description: 'Production MongoDB Index Definitions & Sharding Setup',
        code: `// 1. Initialize Sharded Database
sh.enableSharding("rebuy_events_db");

// 2. Shard Customers Collection on Compound Tenant + Hashed Customer
sh.shardCollection("rebuy_events_db.customer_profiles", {
  "tenant_id": 1,
  "customer_id": "hashed"
});

// 3. Customer Collection Compound Indexes (Strict ESR Rule)
db.customer_profiles.createIndex(
  { "tenant_id": 1, "segment": 1, "churn_probability": -1 },
  { name: "idx_tenant_segment_churn", background: true }
);

db.customer_profiles.createIndex(
  { "tenant_id": 1, "rfm_score.recency_score": 1, "total_spent": -1 },
  { name: "idx_tenant_rfm_monetary", background: true }
);

db.customer_profiles.createIndex(
  { "tenant_id": 1, "phone": 1 },
  { unique: true, name: "idx_tenant_phone_unique", background: true }
);

// 4. Order Events Collection Indexes & Sharding
sh.shardCollection("rebuy_events_db.order_events", {
  "tenant_id": 1,
  "order_id": "hashed"
});

db.order_events.createIndex(
  { "tenant_id": 1, "created_at": -1, "is_repeat_purchase": 1 },
  { name: "idx_tenant_created_repeat", background: true }
);

// 5. Ephemeral Webhook Replay Log with 90-Day TTL
db.webhook_logs.createIndex(
  { "received_at": 1 },
  { expireAfterSeconds: 7776000, name: "idx_webhook_ttl_90d" }
);`
      },
      {
        language: 'sql',
        filename: 'postgres_rls_loyalty_ledger.sql',
        description: 'PostgreSQL Row-Level Security (RLS) & Immutable Loyalty Ledger',
        code: `-- Enable Row-Level Security
ALTER TABLE loyalty_ledger ENABLE ROW LEVEL SECURITY;

-- Enforce Tenant Isolation Policy via Postgres Session Context
CREATE POLICY tenant_isolation_loyalty_ledger ON loyalty_ledger
  FOR ALL
  USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);

-- Immutable Ledger Schema (Never Mutate Balances Directly)
CREATE TABLE loyalty_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  entry_type VARCHAR(32) NOT NULL CHECK (entry_type IN ('earned', 'redeemed', 'bonus', 'referral', 'expired', 'manual_adjustment')),
  points_delta INTEGER NOT NULL,
  balance_after INTEGER NOT NULL CHECK (balance_after >= 0),
  reference_type VARCHAR(32) NOT NULL,
  reference_id VARCHAR(128),
  audit_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for Fast Ledger Timeline Queries
CREATE INDEX idx_loyalty_customer_timeline ON loyalty_ledger (tenant_id, customer_id, created_at DESC);`
      }
    ]
  },
  {
    id: 'connection-pooling-and-resilience',
    number: '6.0',
    title: 'Connection Pooling, Resiliency & Aggregation Optimization',
    subtitle: 'High-Traffic MongoDB Cluster Configuration, Pipeline Tuning & Circuit Breakers',
    category: 'Operations',
    content: `### 6.1 Database Connection Pooling & Cluster Config
For high-traffic e-commerce operations (handling flash sales and Eid festival peaks), database drivers are configured with aggressive connection pooling, secondary-preferred reads for analytics, and majority write concerns for financial/loyalty transactions:

- **\`maxPoolSize: 100\`**: Maximum concurrent socket connections per application replica.
- **\`minPoolSize: 20\`**: Keep warm sockets to prevent initial latency spikes.
- **\`maxIdleTimeMS: 45000\`**: Reap stale idle connections after 45 seconds.
- **\`connectTimeoutMS: 10000\`**: Fail fast on unreachable cluster nodes.
- **\`socketTimeoutMS: 45000\`**: Terminate hung queries to preserve connection slots.
- **\`readPreference: "secondaryPreferred"\`**: Offload heavy RFM analytics aggregations to read replicas, freeing primary node for transactional order webhooks.
- **\`w: "majority"\`**: Write concern ensuring acknowledged writes across replica nodes before returning response to client.

### 6.2 High-Performance Aggregation Query Patterns
To aggregate customer retention metrics over millions of orders without exceeding the 100MB RAM pipeline memory limit:
1. **Early \`$match\` Filtering**: Always place the indexed \`tenant_id\` and date range in the very first pipeline stage.
2. **Narrow \`$project\`**: Strip unneeded payload fields before grouping.
3. **Allow Disk Use**: Explicitly specify \`{ allowDiskUse: true }\` on heavy end-of-month reporting pipelines.`,
    codeSnippets: [
      {
        language: 'typescript',
        filename: 'src/db/mongoClient.ts',
        description: 'Production MongoDB Connection Pooling & Resilience Setup',
        code: `import { MongoClient, MongoClientOptions } from 'mongodb';

const mongoUri = process.env.MONGODB_URI || 'mongodb://replicaSetAdmin:secret@mongo-primary:27017,mongo-secondary:27017/rebuy_events_db?replicaSet=rs0&authSource=admin';

const options: MongoClientOptions = {
  maxPoolSize: 100,
  minPoolSize: 20,
  maxIdleTimeMS: 45000,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  readPreference: 'secondaryPreferred',
  retryWrites: true,
  retryReads: true,
  w: 'majority',
  tls: process.env.NODE_ENV === 'production',
  tlsCAFile: process.env.TLS_CA_CERT_PATH,
};

export const mongoClient = new MongoClient(mongoUri, options);

export async function connectMongoWithRetry(maxRetries = 5, delayMs = 2000): Promise<void> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await mongoClient.connect();
      console.log('✅ MongoDB High-Performance Cluster Connected with Connection Pool (min: 20, max: 100)');
      return;
    } catch (err) {
      console.error(\`⚠️ MongoDB Connection Attempt \${attempt} failed:\`, err);
      if (attempt === maxRetries) throw new Error('Fatal: MongoDB Cluster Unreachable after max retries');
      await new Promise((res) => setTimeout(res, delayMs * attempt));
    }
  }
}`
      },
      {
        language: 'javascript',
        filename: 'rfm-aggregation-pipeline.js',
        description: 'Optimized Covered Aggregation Pipeline for Retention Analytics',
        code: `// High-Performance Pipeline to Calculate Recovered Revenue & Segment Distribution
db.order_events.aggregate([
  // 1. Fast Index-Covered Match Stage on Primary Keys
  {
    $match: {
      tenant_id: "tenant_aarong_fashion_01",
      created_at: { $gte: new ISODate("2026-01-01T00:00:00Z") },
      order_status: { $in: ["delivered", "processing"] }
    }
  },
  // 2. Narrow Projected Fields to Prevent RAM Spills
  {
    $project: {
      customer_id: 1,
      total_amount: 1,
      is_repeat_purchase: 1,
      attributed_campaign_id: 1,
      created_at: 1
    }
  },
  // 3. Group by Attribution & Repeat Status
  {
    $group: {
      _id: {
        isRepeat: "$is_repeat_purchase",
        hasCampaign: { $ne: ["$attributed_campaign_id", null] }
      },
      orderCount: { $sum: 1 },
      totalRevenue: { $sum: "$total_amount" },
      uniqueCustomers: { $addToSet: "$customer_id" }
    }
  },
  // 4. Output Summary Metric Projection
  {
    $project: {
      _id: 0,
      classification: {
        $cond: [
          "$_id.hasCampaign",
          "AI_Recovered_Campaign_Revenue",
          { $cond: ["$_id.isRepeat", "Organic_Repeat_Revenue", "New_Customer_Revenue"] }
        ]
      },
      orderCount: 1,
      totalRevenue: 1,
      customerCount: { $size: "$uniqueCustomers" }
    }
  }
], { allowDiskUse: true });`
      }
    ]
  },
  {
    id: 'security-logging-alerting',
    number: '7.0',
    title: 'Encryption, Comprehensive Logging & Automated Alerting',
    subtitle: 'TLS 1.3, KMS Envelope Encryption, PII Redaction & Cluster Health Alerts',
    category: 'Security',
    content: `### 7.1 Encryption Protocols
- **In-Transit**: Mandatory TLS 1.3 for all inter-node cluster communications, API ingress, and mobile client synchronization.
- **At-Rest**: Envelope encryption using AES-256-GCM backed by AWS KMS / Cloud KMS with customer-managed keys (CMK) for enterprise tenants.
- **PII Redaction**: Customer phone numbers and email addresses are hashed/masked in log streams (\`+88017****5421\`, \`t***r@gmail.com\`).

### 7.2 Structured Audit Trail
Every state-altering event records an immutable JSON audit log containing:
- \`timestamp\`: ISO 8601 UTC timestamp
- \`request_id\`: Distributed trace correlation ID
- \`tenant_id\`: Isolated business workspace identifier
- \`actor_id\` & \`actor_role\`: User identity and RBAC role
- \`action\`: Discrete verb (e.g. \`CAMPAIGN_LAUNCHED\`, \`POINTS_MANUAL_ADJUST\`, \`EXPORT_CUSTOMER_DATA\`)
- \`ip_address\` & \`user_agent\`: Source network origin

### 7.3 Automated Performance Degradation & Failure Alerting Rules
The monitoring system triggers automated Slack / PagerDuty / Webhook alerts under the following thresholds:
1. **P99 API Latency Breach**: API response time $> 250\\text{ms}$ sustained for $> 3\\text{ minutes}$.
2. **MongoDB Connection Pool Saturation**: Active socket utilization $> 85\\%$ of \`maxPoolSize\`.
3. **Webhook Failure Burst**: $> 5\\%$ Shopify webhook ingestion failures within a $5\\text{-minute window}$.
4. **Suspicious Auth Spikes**: $> 10$ failed login attempts from a single IP within $60\\text{ seconds}$ triggers auto IP rate-limiting & SecOps alert.`,
    codeSnippets: [
      {
        language: 'typescript',
        filename: 'src/services/alertingEngine.ts',
        description: 'Automated Real-Time Health & Performance Alerting Service',
        code: `export interface AlertRule {
  name: string;
  metric: 'p99_latency_ms' | 'connection_pool_usage_pct' | 'webhook_error_rate_pct' | 'auth_failures_count';
  threshold: number;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  triggerAction: (currentValue: number) => Promise<void>;
}

export const CLUSTER_ALERT_RULES: AlertRule[] = [
  {
    name: 'P99 Latency SLA Breach',
    metric: 'p99_latency_ms',
    threshold: 250,
    severity: 'CRITICAL',
    triggerAction: async (val) => {
      console.error(\`🚨 [ALERT - CRITICAL] P99 Latency at \${val}ms exceeded 250ms SLA!\`);
    }
  },
  {
    name: 'MongoDB Pool Saturation',
    metric: 'connection_pool_usage_pct',
    threshold: 85,
    severity: 'WARNING',
    triggerAction: async (val) => {
      console.warn(\`⚠️ [ALERT - WARNING] MongoDB Connection Pool at \${val}% capacity. Spawning worker replicas.\`);
    }
  },
  {
    name: 'Shopify Ingestion Webhook Error Spike',
    metric: 'webhook_error_rate_pct',
    threshold: 5.0,
    severity: 'CRITICAL',
    triggerAction: async (val) => {
      console.error(\`🚨 [ALERT - CRITICAL] Shopify Webhook Failure Rate at \${val}%. Inspecting Dead Letter Queue.\`);
    }
  }
];`
      }
    ]
  }
];
