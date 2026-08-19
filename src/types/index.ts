export type CurrencyCode = 'BDT' | 'USD' | 'EUR' | 'GBP' | 'INR';

export type UserRole = 
  | 'super_admin'
  | 'business_owner'
  | 'business_admin'
  | 'manager'
  | 'marketing_manager'
  | 'sales_staff'
  | 'staff'
  | 'customer';

export type CustomerSegment = 
  | 'VIP'
  | 'Loyal'
  | 'Potential VIP'
  | 'Regular'
  | 'New'
  | 'At Risk'
  | 'Dormant'
  | 'Lost';

export type CampaignChannel = 'sms' | 'whatsapp' | 'push' | 'email';

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type RewardType = 'discount_percent' | 'fixed_discount' | 'free_shipping' | 'free_product' | 'cashback';

export interface BusinessTenant {
  id: string;
  name: string;
  category: 'Fashion' | 'Cosmetics' | 'Electronics' | 'Mobile & Gadgets' | 'Restaurant' | 'Grocery' | 'Salon & Spa' | 'Services';
  ownerName: string;
  email: string;
  phone: string;
  currency: CurrencyCode;
  currencySymbol: string;
  timezone: string;
  country: string;
  logo: string;
  loyaltyEarnRate: number; // e.g. 5 points per 100 units
  pointsToCurrencyRatio: number; // e.g. 1 point = 1 unit discount
  shopifyConnected: boolean;
  shopifyStoreUrl?: string;
  monthlyRevenue: number;
  recoveredRevenue: number;
}

export interface Customer {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  registrationDate: string;
  lastPurchaseDate: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  segment: CustomerSegment;
  rfmScore: {
    recencyScore: number; // 1-5
    frequencyScore: number; // 1-5
    monetaryScore: number; // 1-5
    combinedScore: string; // e.g. "554"
  };
  daysSinceLastPurchase: number;
  loyaltyPoints: number;
  loyaltyTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  churnProbability: number; // 0.0 to 1.0
  purchaseProbabilityNext30d: number; // 0.0 to 1.0
  favoriteCategory: string;
  lastProductPurchased: string;
  aiExplainability: {
    churnRiskFactors: string[];
    recommendedAction: string;
    suggestedDiscountPercent: number;
  };
  tags: string[];
  notes?: string;
}

export interface Product {
  id: string;
  tenantId: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  imageUrl: string;
  status: 'active' | 'draft' | 'out_of_stock';
  repeatPurchaseRate: number;
}

export interface Order {
  id: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'bKash' | 'Nagad' | 'COD' | 'Credit Card' | 'Shopify Pay';
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  orderStatus: OrderStatus;
  createdAt: string;
  isRepeatPurchase: boolean;
  attributedCampaignId?: string;
  incrementalRevenue?: number;
}

export interface LoyaltyLedgerEntry {
  id: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  type: 'earned' | 'redeemed' | 'bonus' | 'referral' | 'expired' | 'manual_adjustment';
  points: number;
  balanceAfter: number;
  referenceType: 'order' | 'campaign' | 'reward_redemption' | 'admin_grant';
  referenceId?: string;
  note: string;
  timestamp: string;
}

export interface RewardItem {
  id: string;
  tenantId: string;
  title: string;
  type: RewardType;
  value: number; // discount % or amount
  pointsRequired: number;
  minOrderValue: number;
  code: string;
  expiryDays: number;
  active: boolean;
  redemptionCount: number;
}

export interface Campaign {
  id: string;
  tenantId: string;
  name: string;
  targetSegment: CustomerSegment | 'All';
  channel: CampaignChannel;
  status: 'draft' | 'active' | 'scheduled' | 'completed';
  messageEn: string;
  messageBn: string;
  selectedLanguage: 'en' | 'bn';
  offerType: 'discount' | 'bonus_points' | 'free_shipping';
  discountValue: number;
  discountCode: string;
  scheduledAt?: string;
  sentAt?: string;
  stats: {
    targetedCount: number;
    sentCount: number;
    deliveredCount: number;
    clickedCount: number;
    convertedOrders: number;
    totalRevenueGenerated: number;
    campaignCost: number;
    netIncrementalRevenue: number;
    roi: number; // percentage
  };
}

export interface AutomationWorkflow {
  id: string;
  tenantId: string;
  name: string;
  trigger: 'inactive_60_days' | 'first_purchase' | 'abandoned_cart' | 'vip_threshold' | 'birthday' | 'churn_risk_high';
  conditions: {
    field: string;
    operator: 'equals' | 'greater_than' | 'less_than' | 'in';
    value: string | number;
  }[];
  actions: {
    step: number;
    type: 'generate_coupon' | 'send_whatsapp' | 'send_sms' | 'send_push' | 'grant_points' | 'delay';
    params: Record<string, any>;
  }[];
  active: boolean;
  triggeredCount: number;
  convertedCount: number;
  revenueRecovered: number;
}

export interface AuditLog {
  id: string;
  tenantId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  resource: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface WebhookEvent {
  id: string;
  source: 'Shopify' | 'WooCommerce' | 'Custom API' | 'bKash Merchant';
  eventType: 'orders/create' | 'customers/update' | 'carts/abandon' | 'loyalty/redeem';
  payloadSummary: string;
  status: 'processed' | 'failed' | 'queued';
  receivedAt: string;
  latencyMs: number;
}
