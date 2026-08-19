# ReBuy AI — Enterprise Customer Retention & Repeat-Sales Platform

> **AI-Powered Customer Retention, RFM Quintile Intelligence, Dynamic Loyalty Engine, and Repeat-Sales Automation for Shopify & E-Commerce Brands.**

[![React 19](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0%20Sharded-green.svg)](https://www.mongodb.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%20RLS-336791.svg)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

---

## 📌 Executive Summary

**ReBuy AI** is an enterprise-grade customer retention and repeat-sales SaaS platform designed specifically for e-commerce brands (Shopify Plus, WooCommerce, and Custom Storefronts). It replaces generic blast messaging with personalized, event-driven retention workflows powered by dynamic **RFM (Recency, Frequency, Monetary) quintile scoring**, **AI Churn Propensity prediction**, and an **immutable loyalty points ledger**.

### Primary Value Metric
$$\text{Net Incremental Recovered Revenue} = \text{Attributed Campaign Revenue} - \text{Total Campaign Costs}$$

---

## 🚀 Key Modules & Capabilities

### 1. 📊 Real-Time Retention Dashboard & Attribution
* **Key Performance Indicators**: Retention ROI, Average Order Value (AOV) lift (+22%), Repeat Purchase Rate, and P99 API Latency.
* **Visual ROI Attribution Breakdown**: Channel-by-channel comparison (SMS, WhatsApp, Push, Email) against organic repeat purchase baselines.
* **Live System Status Terminal**: Tail logs, active MongoDB connection pool sockets, and encryption status.

### 2. 🧠 RFM Customer Intelligence Studio
* **Mathematical Quintile Scoring**: Recency ($R \in [1,5]$), Frequency ($F \in [1,5]$), Monetary ($M \in [1,5]$).
* **Dynamic Segments**: *Champions / VIP, Loyal Customers, Potential Loyalists, At Risk, Dormant, Lost*.
* **Customer 360 & AI Explainability**: Churn risk meters, days inactive, total lifetime value, and plain-language driver explanations.

### 3. ✨ Bilingual AI Campaign & Copy Studio
* **Multi-Language Generation**: Generates high-converting marketing copy in **English** and **Bengali (বাংলা)**.
* **Dynamic Token Injection**: `{customer_name}`, `{discount_code}`, `{favorite_category}`, `{points_balance}`.
* **Simulated Mobile Ingress**: Live smartphone preview for SMS, WhatsApp, and Push notifications.

### 4. 🔄 Retention Automation Loops
* **Event-Driven Workflows**: Automated triggers for Cart Abandonment, 60-Day Win-Back, Post-Purchase Cross-Sell, and VIP Anniversary.
* **Rule Engine**: Condition branching (e.g., `daysSinceLastPurchase > 45 AND churnProbability > 0.6`).
* **Visual Node Pipeline**: Step-by-step Trigger $\rightarrow$ Condition $\rightarrow$ Action execution graph.

### 5. 🎁 Loyalty Points Engine & Immutable Ledger
* **Configurable Earning Rules**: e.g., $\text{৳}100 = 5 \text{ Points}$ (5% effective cashback).
* **Tamper-Evident Ledger**: Transaction-based balance updates with cryptographic audit notes. Never directly mutates customer balances without an entry.
* **Instant Coupon Redemption**: Generates unique single-use promo codes upon points redemption.

### 6. 🛍️ Shopify Integration & Webhook Ingress
* **Bidirectional Sync**: Real-time event ingestion for `orders/create`, `checkouts/update`, and `customers/update`.
* **Latency Monitoring**: Sub-15ms p99 webhook ingestion into the MongoDB Event Lake.
* **Interactive Event Simulator**: One-click simulation of real-time incoming orders and checkout updates.

### 7. 🛡️ Role-Based Access Control (RBAC) & Audit Log
* **Role Hierarchy**: *Super Admin, Business Owner, Business Admin, Marketing Manager, Sales Staff / POS, Customer*.
* **Granular Permissions Matrix**: Enforces PII data masking, campaign dispatch authorization, and financial adjustments.
* **Immutable Audit Trail**: Tracks actor, role, verb, target resource, IP address, and UTC timestamp.

### 8. 🗄️ Database Architecture & Sharding Sandbox
* **Compound Indexing (ESR Rule)**:
  ```javascript
  db.customer_profiles.createIndex(
    { "tenant_id": 1, "segment": 1, "churn_probability": -1 },
    { name: "idx_tenant_segment_churn", background: true }
  );
  ```
* **Compound Hashed Sharding Key**:
  ```javascript
  sh.shardCollection("rebuy_events_db.customer_profiles", {
    "tenant_id": 1,
    "customer_id": "hashed"
  });
  ```
* **Interactive Query Explain Plan**: Benchmarks index scans (`IXSCAN`), documents examined vs returned, and execution latency.

### 9. 📈 Executive Reporting & Export Studio
* **Multiple Formats**: Export customer segments, RFM scores, and campaign metrics to **CSV**, **JSON**, or formatted **PDF**.
* **Privacy Controls**: Compliant PII phone & email masking toggle (`+88017****5678`).

### 10. ⚡ Guided Brand Onboarding Wizard
* 3-step rapid setup for new e-commerce brands:
  1. Brand Identity & Industry Vertical (Fashion, Cosmetics, Electronics, Restaurant, Grocery, Services).
  2. Primary Currency Selection (BDT ৳, USD $, EUR €).
  3. Loyalty Points Earn Rate & Reward Catalog Configuration.

---

## 🏗️ Technical Architecture

```
                                  +---------------------------------------+
                                  |     Shopify / Webhook Ingress         |
                                  +-------------------+-------------------+
                                                      |
                                                      v
                                        +-------------+-------------+
                                        |   Express / Node.js Proxy  |
                                        +-------------+-------------+
                                                      |
                         +----------------------------+----------------------------+
                         |                                                         |
                         v                                                         v
          +------------------------------+                          +------------------------------+
          |      PostgreSQL 16 (RLS)     |                          |      MongoDB 7.0 (Sharded)   |
          +------------------------------+                          +------------------------------+
          | • Tenants & User Accounts    |                          | • High-Throughput Event Lake |
          | • Immutable Loyalty Ledger   |                          | • RFM Snapshots (Compound)   |
          | • RBAC & Security Audit Logs |                          | • Webhook Ingress (TTL 90d)  |
          +------------------------------+                          +------------------------------+
```

### Connection Pool Configuration
```typescript
export const mongoConnectionOptions = {
  maxPoolSize: 100,             // Max concurrent sockets per process
  minPoolSize: 20,              // Keep warm sockets to eliminate cold-start lag
  maxIdleTimeMS: 45000,         // Reap idle connections after 45s
  connectTimeoutMS: 10000,      // Fail fast on network partitions
  socketTimeoutMS: 45000,       // Terminate hung queries
  readPreference: 'secondaryPreferred', // Offload analytics to read replicas
  retryWrites: true,            // Auto-retry writes on master failover
  w: 'majority',                // Majority acknowledgment for financial safety
  tls: true                     // TLS 1.3 inter-node encryption
};
```

---

## 📂 Project Structure

```
├── .env.example                  # Environment configuration template
├── metadata.json                 # AI Studio applet metadata
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript compiler configuration
├── vite.config.ts                # Vite build & proxy configuration
├── src/
│   ├── App.tsx                   # Main application layout shell
│   ├── main.tsx                  # React entry point
│   ├── index.css                 # Tailwind CSS v4 design tokens
│   ├── types/
│   │   └── index.ts              # Domain entities, RFM models, RBAC roles
│   ├── context/
│   │   └── ReBuyContext.tsx       # Global state, Shopify simulation & analytics
│   ├── data/
│   │   ├── initialData.ts        # Mock enterprise dataset (Aarong, Artisan, etc.)
│   │   └── prdDocumentation.ts   # Comprehensive Phase 1 PRD & Architecture
│   └── components/
│       ├── Header.tsx            # High Density Top Bar with version & tenant selector
│       ├── Sidebar.tsx           # Dark High Density Sidebar (#0F172A)
│       ├── PRDViewer.tsx         # Interactive PRD & Blueprint Viewer
│       ├── DashboardView.tsx     # KPI cards, ROI attribution & status terminal
│       ├── RFMIntelligenceView.tsx# Quintile segmentation & Customer 360
│       ├── AICampaignStudioView.tsx# Bilingual copy generator & phone simulator
│       ├── AutomationFlowView.tsx# Visual trigger-condition-action pipelines
│       ├── LoyaltyLedgerView.tsx # Points rules, redemption & immutable ledger
│       ├── ShopifyIntegrationView.tsx# Webhook stream & ingestion latency tester
│       ├── SecurityRBACView.tsx  # Permission matrix & tamper-evident audit logs
│       ├── DatabaseSandboxView.tsx# Compound indexes, sharding & query explain
│       ├── ExportReportingView.tsx# CSV/JSON/PDF executive export studio
│       └── OnboardingModal.tsx   # Guided 3-step brand setup wizard
```

---

## 🛠️ Getting Started

### Prerequisites
* Node.js `>= 18.0.0`
* npm `>= 9.0.0`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-org/rebuy-ai.git
   cd rebuy-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🔒 Security & Privacy Standards
- **Transit Encryption**: Strict TLS 1.3 inter-node communication.
- **At-Rest Encryption**: AES-256 KMS envelope encryption.
- **Data Redaction**: Built-in PII masking for customer phone numbers and email addresses.
- **Audit Compliance**: Immutable log storage with 365-day retention policy.

---

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

© 2026 Master Bee Security Labs. All rights reserved.

