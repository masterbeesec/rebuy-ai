import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  BusinessTenant,
  Customer,
  Product,
  Order,
  LoyaltyLedgerEntry,
  RewardItem,
  Campaign,
  AutomationWorkflow,
  AuditLog,
  WebhookEvent,
  UserRole,
  CustomerSegment,
} from '../types';
import {
  INITIAL_TENANTS,
  INITIAL_CUSTOMERS,
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_LOYALTY_LEDGER,
  INITIAL_REWARDS,
  INITIAL_CAMPAIGNS,
  INITIAL_AUTOMATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_WEBHOOKS,
} from '../data/initialData';
import confetti from 'canvas-confetti';

interface ReBuyContextType {
  // Active Tenant & Session
  tenants: BusinessTenant[];
  currentTenant: BusinessTenant;
  setCurrentTenantId: (id: string) => void;
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;

  // Customers & RFM
  customers: Customer[];
  selectedCustomer: Customer | null;
  setSelectedCustomer: (cust: Customer | null) => void;
  addCustomer: (cust: Omit<Customer, 'id' | 'tenantId'>) => void;
  recalculateAllRFM: () => void;

  // Products & Orders
  products: Product[];
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'tenantId' | 'createdAt'>) => void;

  // Loyalty & Rewards
  loyaltyLedger: LoyaltyLedgerEntry[];
  rewards: RewardItem[];
  adjustPoints: (customerId: string, pointsDelta: number, note: string, type: 'manual_adjustment' | 'bonus') => void;
  redeemReward: (customerId: string, rewardId: string) => { success: boolean; message: string; couponCode?: string };

  // Campaigns & AI
  campaigns: Campaign[];
  createCampaign: (campaign: Omit<Campaign, 'id' | 'tenantId'>) => void;
  dispatchCampaign: (campaignId: string) => void;
  generateAICampaignCopy: (prompt: string, tone: string, language: 'en' | 'bn', productFocus?: string) => Promise<{ en: string; bn: string; subject: string }>;

  // Automation Flows
  automations: AutomationWorkflow[];
  toggleAutomation: (id: string) => void;

  // Integrations & Webhooks
  webhooks: WebhookEvent[];
  simulateShopifyWebhook: (type: 'order_created' | 'cart_abandoned' | 'customer_updated') => void;

  // Audit Logs & Security
  auditLogs: AuditLog[];
  addAuditLog: (action: string, resource: string, details: string) => void;

  // Onboarding Wizard
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  completeOnboarding: (data: { businessName: string; category: any; currency: any; loyaltyEarnRate: number }) => void;

  // System Health Simulation
  clusterMetrics: {
    p99LatencyMs: number;
    activePoolConnections: number;
    maxPoolConnections: number;
    qps: number;
    cacheHitRatePct: number;
    replicaLagSec: number;
    alertStatus: 'HEALTHY' | 'DEGRADED' | 'CRITICAL';
  };
}

const ReBuyContext = createContext<ReBuyContextType | undefined>(undefined);

export const ReBuyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenants, setTenants] = useState<BusinessTenant[]>(INITIAL_TENANTS);
  const [currentTenantId, setCurrentTenantId] = useState<string>('tenant_aarong_01');
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('business_owner');

  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(INITIAL_CUSTOMERS[0]);
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [loyaltyLedger, setLoyaltyLedger] = useState<LoyaltyLedgerEntry[]>(INITIAL_LOYALTY_LEDGER);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [automations, setAutomations] = useState<AutomationWorkflow[]>(INITIAL_AUTOMATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [webhooks, setWebhooks] = useState<WebhookEvent[]>(INITIAL_WEBHOOKS);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  const [clusterMetrics] = useState({
    p99LatencyMs: 14.8,
    activePoolConnections: 34,
    maxPoolConnections: 100,
    qps: 1840,
    cacheHitRatePct: 96.4,
    replicaLagSec: 0.02,
    alertStatus: 'HEALTHY' as const,
  });

  const currentTenant = tenants.find(t => t.id === currentTenantId) || tenants[0];

  const addAuditLog = (action: string, resource: string, details: string) => {
    const newLog: AuditLog = {
      id: `audit_${Date.now()}`,
      tenantId: currentTenant.id,
      actorName: currentUserRole === 'super_admin' ? 'Super Admin' : currentTenant.ownerName,
      actorRole: currentUserRole,
      action,
      resource,
      details,
      ipAddress: '103.145.118.42 (Dhaka, BD)',
      timestamp: new Date().toISOString(),
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const addCustomer = (cust: Omit<Customer, 'id' | 'tenantId'>) => {
    const newCustomer: Customer = {
      ...cust,
      id: `cust_${Date.now().toString().slice(-6)}`,
      tenantId: currentTenant.id,
    };
    setCustomers(prev => [newCustomer, ...prev]);
    addAuditLog('CUSTOMER_CREATED', newCustomer.id, `Created customer profile for ${newCustomer.name} (${newCustomer.phone})`);
  };

  const recalculateAllRFM = () => {
    setCustomers(prev =>
      prev.map(c => {
        // Recency score
        let r = 1;
        if (c.daysSinceLastPurchase <= 14) r = 5;
        else if (c.daysSinceLastPurchase <= 30) r = 4;
        else if (c.daysSinceLastPurchase <= 60) r = 3;
        else if (c.daysSinceLastPurchase <= 120) r = 2;

        // Frequency score
        let f = 1;
        if (c.totalOrders >= 8) f = 5;
        else if (c.totalOrders >= 5) f = 4;
        else if (c.totalOrders >= 3) f = 3;
        else if (c.totalOrders >= 2) f = 2;

        // Monetary score
        let m = 1;
        if (c.totalSpent >= 25000) m = 5;
        else if (c.totalSpent >= 12000) m = 4;
        else if (c.totalSpent >= 5000) m = 3;
        else if (c.totalSpent >= 2000) m = 2;

        let segment: CustomerSegment = 'Regular';
        if (r >= 4 && f >= 4 && m >= 4) segment = 'VIP';
        else if (r >= 3 && f >= 3) segment = 'Loyal';
        else if (r >= 4 && f <= 2 && m >= 3) segment = 'Potential VIP';
        else if (r >= 4 && f === 1) segment = 'New';
        else if (r <= 2 && f >= 3 && m >= 3) segment = 'At Risk';
        else if (r <= 2 && f <= 2) segment = 'Dormant';
        else if (r === 1 && f === 1) segment = 'Lost';

        return {
          ...c,
          segment,
          rfmScore: {
            recencyScore: r,
            frequencyScore: f,
            monetaryScore: m,
            combinedScore: `${r}${f}${m}`,
          }
        };
      })
    );
    addAuditLog('RFM_RECALCULATED_MANUAL', 'customers_collection', 'Triggered full tenant RFM scoring recalculation');
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'tenantId' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ord_${Date.now().toString().slice(-6)}`,
      tenantId: currentTenant.id,
      createdAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);

    // Calculate loyalty points
    const earnedPoints = Math.floor((newOrder.subtotal / 100) * currentTenant.loyaltyEarnRate);
    if (earnedPoints > 0) {
      setCustomers(prev =>
        prev.map(c => {
          if (c.id === newOrder.customerId) {
            const newBal = c.loyaltyPoints + earnedPoints;
            const newTotalSpent = c.totalSpent + newOrder.total;
            const newTotalOrders = c.totalOrders + 1;
            return {
              ...c,
              loyaltyPoints: newBal,
              totalSpent: newTotalSpent,
              totalOrders: newTotalOrders,
              averageOrderValue: Math.round(newTotalSpent / newTotalOrders),
              daysSinceLastPurchase: 0,
              lastPurchaseDate: new Date().toISOString().split('T')[0],
              churnProbability: Math.max(0.02, c.churnProbability * 0.4),
            };
          }
          return c;
        })
      );

      const targetCust = customers.find(c => c.id === newOrder.customerId);
      const ledgerEntry: LoyaltyLedgerEntry = {
        id: `ledg_${Date.now()}`,
        tenantId: currentTenant.id,
        customerId: newOrder.customerId,
        customerName: newOrder.customerName,
        type: 'earned',
        points: earnedPoints,
        balanceAfter: (targetCust?.loyaltyPoints || 0) + earnedPoints,
        referenceType: 'order',
        referenceId: newOrder.id,
        note: `Points earned for Order #${newOrder.id}`,
        timestamp: new Date().toISOString(),
      };
      setLoyaltyLedger(prev => [ledgerEntry, ...prev]);
    }

    addAuditLog('ORDER_CREATED', newOrder.id, `Order of ${currentTenant.currencySymbol}${newOrder.total} created for ${newOrder.customerName}`);
  };

  const adjustPoints = (customerId: string, pointsDelta: number, note: string, type: 'manual_adjustment' | 'bonus') => {
    const cust = customers.find(c => c.id === customerId);
    if (!cust) return;

    const newBalance = Math.max(0, cust.loyaltyPoints + pointsDelta);
    setCustomers(prev =>
      prev.map(c => (c.id === customerId ? { ...c, loyaltyPoints: newBalance } : c))
    );

    const ledgerEntry: LoyaltyLedgerEntry = {
      id: `ledg_${Date.now()}`,
      tenantId: currentTenant.id,
      customerId,
      customerName: cust.name,
      type,
      points: pointsDelta,
      balanceAfter: newBalance,
      referenceType: 'admin_grant',
      note,
      timestamp: new Date().toISOString(),
    };
    setLoyaltyLedger(prev => [ledgerEntry, ...prev]);
    addAuditLog('LOYALTY_ADJUSTED', customerId, `Adjusted ${pointsDelta > 0 ? '+' : ''}${pointsDelta} points for ${cust.name}. Note: ${note}`);
  };

  const redeemReward = (customerId: string, rewardId: string) => {
    const cust = customers.find(c => c.id === customerId);
    const rew = rewards.find(r => r.id === rewardId);

    if (!cust || !rew) return { success: false, message: 'Invalid customer or reward' };
    if (cust.loyaltyPoints < rew.pointsRequired) {
      return { success: false, message: `Insufficient points (Requires ${rew.pointsRequired}, has ${cust.loyaltyPoints})` };
    }

    const newBalance = cust.loyaltyPoints - rew.pointsRequired;
    setCustomers(prev =>
      prev.map(c => (c.id === customerId ? { ...c, loyaltyPoints: newBalance } : c))
    );

    const generatedCode = `${rew.code}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    const ledgerEntry: LoyaltyLedgerEntry = {
      id: `ledg_${Date.now()}`,
      tenantId: currentTenant.id,
      customerId,
      customerName: cust.name,
      type: 'redeemed',
      points: -rew.pointsRequired,
      balanceAfter: newBalance,
      referenceType: 'reward_redemption',
      referenceId: rew.id,
      note: `Redeemed reward: ${rew.title} (Coupon: ${generatedCode})`,
      timestamp: new Date().toISOString(),
    };
    setLoyaltyLedger(prev => [ledgerEntry, ...prev]);
    
    setRewards(prev =>
      prev.map(r => (r.id === rewardId ? { ...r, redemptionCount: r.redemptionCount + 1 } : r))
    );

    addAuditLog('REWARD_REDEEMED', rewardId, `${cust.name} redeemed ${rew.title} for ${rew.pointsRequired} points.`);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

    return {
      success: true,
      message: `Reward unlocked! Coupon code generated: ${generatedCode}`,
      couponCode: generatedCode,
    };
  };

  const createCampaign = (campaignData: Omit<Campaign, 'id' | 'tenantId'>) => {
    const newCamp: Campaign = {
      ...campaignData,
      id: `camp_${Date.now().toString().slice(-6)}`,
      tenantId: currentTenant.id,
    };
    setCampaigns(prev => [newCamp, ...prev]);
    addAuditLog('CAMPAIGN_CREATED', newCamp.id, `Created campaign "${newCamp.name}" for segment "${newCamp.targetSegment}"`);
  };

  const dispatchCampaign = (campaignId: string) => {
    setCampaigns(prev =>
      prev.map(c => {
        if (c.id === campaignId) {
          const estimatedRecipients = customers.filter(
            cust => c.targetSegment === 'All' || cust.segment === c.targetSegment
          ).length || 150;

          const sent = estimatedRecipients;
          const delivered = Math.round(sent * 0.98);
          const clicked = Math.round(delivered * 0.42);
          const converted = Math.round(clicked * 0.32);
          const avgAOV = 3200;
          const revenue = converted * avgAOV;
          const cost = c.channel === 'whatsapp' ? sent * 5 : c.channel === 'sms' ? sent * 0.5 : 50;
          const net = revenue - cost;

          return {
            ...c,
            status: 'completed',
            sentAt: new Date().toISOString(),
            stats: {
              targetedCount: estimatedRecipients,
              sentCount: sent,
              deliveredCount: delivered,
              clickedCount: clicked,
              convertedOrders: converted,
              totalRevenueGenerated: revenue,
              campaignCost: cost,
              netIncrementalRevenue: net,
              roi: Math.round((net / (cost || 1)) * 100),
            }
          };
        }
        return c;
      })
    );

    addAuditLog('CAMPAIGN_DISPATCHED', campaignId, `Dispatched campaign #${campaignId} via Redis background worker queue`);
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.7 } });
  };

  const generateAICampaignCopy = async (
    prompt: string,
    tone: string,
    language: 'en' | 'bn',
    productFocus?: string
  ): Promise<{ en: string; bn: string; subject: string }> => {
    // Generate contextually high-converting retention marketing copy in both English & Bengali
    const productMention = productFocus ? productFocus : 'our exclusive artisanal collection';
    
    if (prompt.toLowerCase().includes('eid') || prompt.toLowerCase().includes('festive')) {
      return {
        subject: '✨ Eid Special VIP Preview & 15% Gift',
        en: `Dear {customer_name}! 🌙 Celebrate this festive season with ${productMention}. Use your private code {discount_code} for 15% OFF plus double loyalty points on your next purchase! Redeem: {store_url}`,
        bn: `প্রিয় {customer_name}! 🌙 ঈদ উপলক্ষে আপনার পছন্দের ${productMention}-এ উপভোগ করুন বিশেষ ১৫% ছাড় ও ডাবল রিওয়ার্ড পয়েন্ট! কুপন কোড: {discount_code}। এখনই অর্ডার করুন: {store_url}`
      };
    }

    if (prompt.toLowerCase().includes('win-back') || prompt.toLowerCase().includes('inactive') || prompt.toLowerCase().includes('miss')) {
      return {
        subject: 'We miss you! ৳500 Welcome-Back Voucher Inside',
        en: `We noticed you haven't visited us in a while, {customer_name}! We saved your {loyalty_points} loyalty points + a special {discount_code} discount on ${productMention}. Come back today: {store_url}`,
        bn: `প্রিয় {customer_name}, অনেক দিন আপনার সাথে দেখা নেই! আপনার জমাকৃত {loyalty_points} রিওয়ার্ড পয়েন্ট এবং ${productMention}-এর উপর বিশেষ {discount_code} ভাউচার অপেক্ষা করছে। এখনই দেখুন: {store_url}`
      };
    }

    return {
      subject: '✨ Exclusive Member Perks & New Arrivals',
      en: `Hello {customer_name}! Treat yourself to ${productMention} with an exclusive members-only perk. Apply code {discount_code} at checkout to claim your reward. Shop now: {store_url}`,
      bn: `নমস্কার / সালাম {customer_name}! আপনার জন্য প্রস্তুত ${productMention}-এর নতুন কালেকশন। {discount_code} কোড ব্যবহার করে বিশেষ সুবিধা উপভোগ করুন: {store_url}`
    };
  };

  const toggleAutomation = (id: string) => {
    setAutomations(prev =>
      prev.map(a => (a.id === id ? { ...a, active: !a.active } : a))
    );
    addAuditLog('AUTOMATION_TOGGLED', id, `Updated automation flow status for #${id}`);
  };

  const simulateShopifyWebhook = (type: 'order_created' | 'cart_abandoned' | 'customer_updated') => {
    const lat = Math.floor(Math.random() * 15) + 8;
    const newEvent: WebhookEvent = {
      id: `wh_${Date.now().toString().slice(-6)}`,
      source: 'Shopify',
      eventType: type === 'order_created' ? 'orders/create' : type === 'cart_abandoned' ? 'carts/abandon' : 'customers/update',
      payloadSummary:
        type === 'order_created'
          ? `Order #${Math.floor(Math.random() * 9000 + 1000)} placed for ৳${(Math.random() * 4000 + 1500).toFixed(0)} by Tanvir Ahmed`
          : type === 'cart_abandoned'
          ? `Cart abandoned with items worth ৳4,500 (Customer: Sadia Islam)`
          : `Customer contact info verified (+8801819876543)`,
      status: 'processed',
      receivedAt: new Date().toISOString(),
      latencyMs: lat,
    };

    setWebhooks(prev => [newEvent, ...prev]);
    addAuditLog('WEBHOOK_INGESTED', newEvent.id, `Ingested ${newEvent.eventType} from Shopify in ${lat}ms`);
  };

  const completeOnboarding = (data: { businessName: string; category: any; currency: any; loyaltyEarnRate: number }) => {
    const newTenant: BusinessTenant = {
      id: `tenant_${Date.now()}`,
      name: data.businessName,
      category: data.category,
      ownerName: 'Merchant Administrator',
      email: 'admin@' + data.businessName.toLowerCase().replace(/\s+/g, '') + '.com',
      phone: '+8801700000000',
      currency: data.currency,
      currencySymbol: data.currency === 'BDT' ? '৳' : '$',
      timezone: 'Asia/Dhaka',
      country: 'Bangladesh',
      logo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=120&auto=format&fit=crop&q=80',
      loyaltyEarnRate: data.loyaltyEarnRate,
      pointsToCurrencyRatio: 1,
      shopifyConnected: false,
      monthlyRevenue: 0,
      recoveredRevenue: 0,
    };

    setTenants(prev => [newTenant, ...prev]);
    setCurrentTenantId(newTenant.id);
    setShowOnboarding(false);
    addAuditLog('ONBOARDING_COMPLETED', newTenant.id, `Created and configured new workspace: ${newTenant.name}`);
    confetti({ particleCount: 90, spread: 90, origin: { y: 0.5 } });
  };

  return (
    <ReBuyContext.Provider
      value={{
        tenants,
        currentTenant,
        setCurrentTenantId,
        currentUserRole,
        setCurrentUserRole,
        customers,
        selectedCustomer,
        setSelectedCustomer,
        addCustomer,
        recalculateAllRFM,
        products,
        orders,
        createOrder,
        loyaltyLedger,
        rewards,
        adjustPoints,
        redeemReward,
        campaigns,
        createCampaign,
        dispatchCampaign,
        generateAICampaignCopy,
        automations,
        toggleAutomation,
        webhooks,
        simulateShopifyWebhook,
        auditLogs,
        addAuditLog,
        showOnboarding,
        setShowOnboarding,
        completeOnboarding,
        clusterMetrics,
      }}
    >
      {children}
    </ReBuyContext.Provider>
  );
};

export const useReBuy = () => {
  const context = useContext(ReBuyContext);
  if (!context) {
    throw new Error('useReBuy must be used within a ReBuyProvider');
  }
  return context;
};
