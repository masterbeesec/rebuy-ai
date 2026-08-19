import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  Database, 
  Layers, 
  Zap, 
  Activity, 
  Copy, 
  Check, 
  Terminal, 
  ShieldCheck, 
  Sliders,
  Play
} from 'lucide-react';

export const DatabaseSandboxView: React.FC = () => {
  const { clusterMetrics } = useReBuy();
  const [activeTab, setActiveTab] = useState<'indexes' | 'sharding' | 'aggregation' | 'pooling' | 'alerts'>('indexes');
  const [copied, setCopied] = useState<boolean>(false);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);
  const [queryExecutionStats, setQueryExecutionStats] = useState<{
    indexUsed: string;
    docsExamined: number;
    docsReturned: number;
    executionTimeMs: number;
    isCovered: boolean;
  }>({
    indexUsed: 'idx_tenant_segment_churn',
    docsExamined: 7,
    docsReturned: 7,
    executionTimeMs: 1.8,
    isCovered: true,
  });

  const handleRunQuerySimulation = () => {
    setSimulationRunning(true);
    setTimeout(() => {
      setQueryExecutionStats({
        indexUsed: 'idx_tenant_segment_churn',
        docsExamined: 7,
        docsReturned: 7,
        executionTimeMs: Number((Math.random() * 2 + 1.1).toFixed(1)),
        isCovered: true,
      });
      setSimulationRunning(false);
    }, 400);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              MongoDB Indexing, Sharding & Connection Pool Sandbox
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enterprise database configuration: Compound ESR indexes, hashed sharding keys, aggregation pipeline tuning, and connection pooling.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            TLS 1.3 Encrypted Inter-Node Mesh
          </span>
        </div>
      </div>

      {/* Cluster Metrics Live Widget */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 block font-medium">P99 Read Latency</span>
          <span className="text-lg font-black text-emerald-600">{clusterMetrics.p99LatencyMs} ms</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">Target: &lt; 25ms SLA</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 block font-medium">Connection Pool</span>
          <span className="text-lg font-black text-indigo-600">{clusterMetrics.activePoolConnections} / {clusterMetrics.maxPoolConnections}</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">min: 20, max: 100</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 block font-medium">Read Replica Lag</span>
          <span className="text-lg font-black text-slate-900">{clusterMetrics.replicaLagSec}s</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">secondaryPreferred</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[10px] text-slate-500 block font-medium">Cache Hit Rate</span>
          <span className="text-lg font-black text-purple-600">{clusterMetrics.cacheHitRatePct}%</span>
          <span className="text-[10px] text-slate-400 block mt-0.5">WiredTiger Cache</span>
        </div>
      </div>

      {/* Code Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-2xs overflow-hidden space-y-4 p-5 sm:p-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'indexes', label: '1. Compound Indexes (ESR)' },
              { id: 'sharding', label: '2. Sharding Architecture' },
              { id: 'aggregation', label: '3. Aggregation Pipelines' },
              { id: 'pooling', label: '4. Pool & Retry Config' },
              { id: 'alerts', label: '5. Degradation Alerts' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleRunQuerySimulation}
            disabled={simulationRunning}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 transition shadow-2xs"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{simulationRunning ? 'Benchmarking...' : 'Test Index Plan'}</span>
          </button>
        </div>

        {/* Explain Plan Result Simulation */}
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-indigo-600" />
            <span className="font-semibold text-slate-800">Query Explain Execution Plan:</span>
            <span className="font-mono text-indigo-600 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
              IXSCAN via {queryExecutionStats.indexUsed}
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <div>
              <span>Docs Examined: </span>
              <strong className="text-slate-900">{queryExecutionStats.docsExamined}</strong>
            </div>
            <div>
              <span>Docs Returned: </span>
              <strong className="text-slate-900">{queryExecutionStats.docsReturned}</strong>
            </div>
            <div>
              <span>Time: </span>
              <strong className="text-emerald-600">{queryExecutionStats.executionTimeMs} ms</strong>
            </div>
            <div>
              <span className="rounded bg-emerald-100 text-emerald-800 px-1.5 py-0.2 font-bold text-[10px]">
                Covered Index (0 Disk I/O)
              </span>
            </div>
          </div>
        </div>

        {/* Tab Contents */}
        {activeTab === 'indexes' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              Production Compound Indexes (Equality, Sort, Range - ESR Rule)
            </h3>
            <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400 overflow-x-auto">
              <pre>{`// 1. Fast Customer Retention & Churn Filter (ESR: tenant_id [E], segment [E], churn_probability [R])
db.customer_profiles.createIndex(
  { "tenant_id": 1, "segment": 1, "churn_probability": -1 },
  { name: "idx_tenant_segment_churn", background: true }
);

// 2. RFM Recency & Monetary Sorting Index
db.customer_profiles.createIndex(
  { "tenant_id": 1, "rfm_score.recency_score": 1, "total_spent": -1 },
  { name: "idx_tenant_rfm_monetary", background: true }
);

// 3. Unique Phone Lookup within Tenant Workspace
db.customer_profiles.createIndex(
  { "tenant_id": 1, "phone": 1 },
  { unique: true, name: "idx_tenant_phone_unique", background: true }
);

// 4. Ephemeral Webhook Replay Log with 90-Day Auto-TTL
db.webhook_logs.createIndex(
  { "received_at": 1 },
  { expireAfterSeconds: 7776000, name: "idx_webhook_ttl_90d" }
);`}</pre>
            </div>
          </div>
        )}

        {activeTab === 'sharding' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              Sharded Cluster Topology & Compound Shard Key
            </h3>
            <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
              <pre>{`// Enable Sharding on Database
sh.enableSharding("rebuy_events_db");

// Compound Hashed Shard Key to guarantee tenant isolation while preventing jumbo chunks:
// - Equality queries scoped by tenant_id route directly to targeted shard (no scatter-gather broadcast)
// - Hashed customer_id uniformly distributes write ingestion across shards
sh.shardCollection("rebuy_events_db.customer_profiles", {
  "tenant_id": 1,
  "customer_id": "hashed"
});

// Shard Orders Collection
sh.shardCollection("rebuy_events_db.order_events", {
  "tenant_id": 1,
  "order_id": "hashed"
});`}</pre>
            </div>
          </div>
        )}

        {activeTab === 'aggregation' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              High-Throughput Aggregation Pipeline (Covered Index Optimization)
            </h3>
            <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-amber-300 overflow-x-auto">
              <pre>{`// Aggregating 10M+ orders with minimal RAM footprint
db.order_events.aggregate([
  // 1. First stage MUST use indexed tenant and date filter
  {
    $match: {
      tenant_id: "tenant_aarong_01",
      created_at: { $gte: new ISODate("2026-01-01T00:00:00Z") },
      order_status: "delivered"
    }
  },
  // 2. Narrow fields to prevent pipeline RAM spills (<100MB buffer)
  {
    $project: {
      customer_id: 1,
      total_amount: 1,
      is_repeat_purchase: 1,
      attributed_campaign_id: 1
    }
  },
  // 3. Aggregate incremental attribution metrics
  {
    $group: {
      _id: "$is_repeat_purchase",
      totalRevenue: { $sum: "$total_amount" },
      repeatOrderCount: { $sum: 1 },
      distinctCustomers: { $addToSet: "$customer_id" }
    }
  }
], { allowDiskUse: true });`}</pre>
            </div>
          </div>
        )}

        {activeTab === 'pooling' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              Connection Pool & Resilient Driver Configuration
            </h3>
            <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>{`import { MongoClientOptions } from 'mongodb';

export const mongoConnectionOptions: MongoClientOptions = {
  maxPoolSize: 100,             // Max concurrent sockets per process
  minPoolSize: 20,              // Keep warm sockets to avoid latency spikes
  maxIdleTimeMS: 45000,         // Reap idle connections after 45s
  connectTimeoutMS: 10000,      // Fail fast on network partitions
  socketTimeoutMS: 45000,       // Terminate hung queries
  readPreference: 'secondaryPreferred', // Offload heavy RFM analytics to read replicas
  retryWrites: true,            // Auto retry failed writes on master failover
  retryReads: true,             // Auto retry reads on replica switch
  w: 'majority',                // Majority write acknowledgment for financial safety
  tls: true,                    // TLS 1.3 inter-node encryption
  tlsCAFile: '/etc/ssl/certs/rebuy-cluster-ca.pem'
};`}</pre>
            </div>
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900">
              Automated Performance Degradation & Failure Alerting Rules
            </h3>
            <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-rose-300 overflow-x-auto">
              <pre>{`// Alerting Rules Configured in Prometheus / Datadog
1. CRITICAL: P99 Latency > 250ms for 3 consecutive minutes
   Trigger: PagerDuty On-Call + Spawns read-replica autoscaling

2. WARNING: MongoDB Connection Pool Utilization > 85% of maxPoolSize
   Trigger: Slack #infra-alerts + Worker queue backpressure throttling

3. CRITICAL: Shopify Webhook Ingestion Failure Rate > 5.0%
   Trigger: Dead Letter Queue circuit breaker + Merchant webhook health status alert

4. SECURITY: > 10 Failed Auth Attempts from single IP within 60s
   Trigger: Automated IP Ban (Redis Rate Limiter) + SecOps Incident Log`}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
