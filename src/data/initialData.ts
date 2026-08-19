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
} from '../types';

export const INITIAL_TENANTS: BusinessTenant[] = [
  {
    id: 'tenant_aarong_01',
    name: 'Aarong Style & Apparel',
    category: 'Fashion',
    ownerName: 'Shahidul Alam',
    email: 'contact@aarongstyle.example.com',
    phone: '+8801711223344',
    currency: 'BDT',
    currencySymbol: '৳',
    timezone: 'Asia/Dhaka',
    country: 'Bangladesh',
    logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=120&auto=format&fit=crop&q=80',
    loyaltyEarnRate: 5, // 5 points per ৳100
    pointsToCurrencyRatio: 1, // 1 point = ৳1
    shopifyConnected: true,
    shopifyStoreUrl: 'aarong-style-bd.myshopify.com',
    monthlyRevenue: 1850000,
    recoveredRevenue: 342000,
  },
  {
    id: 'tenant_glow_02',
    name: 'Glow Naturals Cosmetics',
    category: 'Cosmetics',
    ownerName: 'Farhana Rahman',
    email: 'info@glownaturals.example.com',
    phone: '+8801822334455',
    currency: 'BDT',
    currencySymbol: '৳',
    timezone: 'Asia/Dhaka',
    country: 'Bangladesh',
    logo: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=120&auto=format&fit=crop&q=80',
    loyaltyEarnRate: 4,
    pointsToCurrencyRatio: 1,
    shopifyConnected: true,
    shopifyStoreUrl: 'glow-naturals-bd.myshopify.com',
    monthlyRevenue: 980000,
    recoveredRevenue: 198000,
  },
  {
    id: 'tenant_gadget_03',
    name: 'GadgetHub Pro',
    category: 'Electronics',
    ownerName: 'Rayhan Chowdhury',
    email: 'sales@gadgethub.example.com',
    phone: '+8801933445566',
    currency: 'BDT',
    currencySymbol: '৳',
    timezone: 'Asia/Dhaka',
    country: 'Bangladesh',
    logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80',
    loyaltyEarnRate: 2,
    pointsToCurrencyRatio: 1,
    shopifyConnected: false,
    monthlyRevenue: 3200000,
    recoveredRevenue: 512000,
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust_01',
    tenantId: 'tenant_aarong_01',
    name: 'Tanvir Ahmed',
    phone: '+8801712345678',
    email: 'tanvir.ahmed@example.com',
    location: 'Gulshan-2, Dhaka',
    registrationDate: '2025-06-15',
    lastPurchaseDate: '2026-05-12',
    totalOrders: 5,
    totalSpent: 18400,
    averageOrderValue: 3680,
    segment: 'At Risk',
    rfmScore: { recencyScore: 2, frequencyScore: 4, monetaryScore: 4, combinedScore: '244' },
    daysSinceLastPurchase: 97,
    loyaltyPoints: 420,
    loyaltyTier: 'Silver',
    churnProbability: 0.84,
    purchaseProbabilityNext30d: 0.28,
    favoriteCategory: 'Panjabi & Traditional',
    lastProductPurchased: 'Royal Silk Embroidered Panjabi',
    aiExplainability: {
      churnRiskFactors: [
        'Inactive for 97 days (Previous average order frequency was 32 days)',
        'Opened Eid promo SMS but abandoned cart without checkout',
        'Loyalty balance of 420 points expiring in 14 days'
      ],
      recommendedAction: 'Send targeted WhatsApp win-back with 15% discount code + bonus 100 points',
      suggestedDiscountPercent: 15
    },
    tags: ['Festive Buyer', 'High AOV', 'WhatsApp Preferred']
  },
  {
    id: 'cust_02',
    tenantId: 'tenant_aarong_01',
    name: 'Nusrat Jahan',
    phone: '+8801819876543',
    email: 'nusrat.jahan@example.com',
    location: 'Dhanmondi, Dhaka',
    registrationDate: '2025-01-10',
    lastPurchaseDate: '2026-08-11',
    totalOrders: 14,
    totalSpent: 52400,
    averageOrderValue: 3742,
    segment: 'VIP',
    rfmScore: { recencyScore: 5, frequencyScore: 5, monetaryScore: 5, combinedScore: '555' },
    daysSinceLastPurchase: 6,
    loyaltyPoints: 1650,
    loyaltyTier: 'Platinum',
    churnProbability: 0.04,
    purchaseProbabilityNext30d: 0.92,
    favoriteCategory: 'Saree & Handloom',
    lastProductPurchased: 'Muslin Jamdani Saree - Crimson',
    aiExplainability: {
      churnRiskFactors: ['Very low churn risk. Extremely loyal brand advocate.'],
      recommendedAction: 'Grant exclusive VIP early-access to upcoming autumn collection without heavy discounts',
      suggestedDiscountPercent: 0
    },
    tags: ['VIP Brand Advocate', 'Platinum Tier', 'High CLV']
  },
  {
    id: 'cust_03',
    tenantId: 'tenant_aarong_01',
    name: 'Farhan Kabir',
    phone: '+8801911447788',
    email: 'farhan.kabir@example.com',
    location: 'Uttara, Dhaka',
    registrationDate: '2025-09-01',
    lastPurchaseDate: '2026-07-27',
    totalOrders: 6,
    totalSpent: 19800,
    averageOrderValue: 3300,
    segment: 'Loyal',
    rfmScore: { recencyScore: 4, frequencyScore: 4, monetaryScore: 4, combinedScore: '444' },
    daysSinceLastPurchase: 21,
    loyaltyPoints: 680,
    loyaltyTier: 'Gold',
    churnProbability: 0.16,
    purchaseProbabilityNext30d: 0.78,
    favoriteCategory: 'Casual Shirts & Polos',
    lastProductPurchased: 'Organic Linen Casual Shirt - Sky Blue',
    aiExplainability: {
      churnRiskFactors: ['Consistent buying interval, high engagement with push notifications.'],
      recommendedAction: 'Cross-sell matching linen trousers with 2x loyalty point booster',
      suggestedDiscountPercent: 10
    },
    tags: ['Loyal Buyer', 'Cross-Sell Candidate']
  },
  {
    id: 'cust_04',
    tenantId: 'tenant_aarong_01',
    name: 'Sadia Islam',
    phone: '+8801611335577',
    email: 'sadia.islam@example.com',
    location: 'Chittagong Port City',
    registrationDate: '2026-06-10',
    lastPurchaseDate: '2026-08-05',
    totalOrders: 2,
    totalSpent: 14200,
    averageOrderValue: 7100,
    segment: 'Potential VIP',
    rfmScore: { recencyScore: 5, frequencyScore: 2, monetaryScore: 4, combinedScore: '524' },
    daysSinceLastPurchase: 12,
    loyaltyPoints: 490,
    loyaltyTier: 'Silver',
    churnProbability: 0.22,
    purchaseProbabilityNext30d: 0.65,
    favoriteCategory: 'Designer Kurtis & Fusion',
    lastProductPurchased: 'Silk Embroidered Fusion Tunic',
    aiExplainability: {
      churnRiskFactors: ['New customer with unusually high basket size; needs habit reinforcement.'],
      recommendedAction: 'Send 2nd-purchase welcome gift reward valid for 10 days',
      suggestedDiscountPercent: 10
    },
    tags: ['High Basket', 'New Potential VIP']
  },
  {
    id: 'cust_05',
    tenantId: 'tenant_aarong_01',
    name: 'Mahbubur Rahman',
    phone: '+8801511224466',
    email: 'mahbub.r@example.com',
    location: 'Sylhet',
    registrationDate: '2025-04-12',
    lastPurchaseDate: '2026-03-30',
    totalOrders: 2,
    totalSpent: 3900,
    averageOrderValue: 1950,
    segment: 'Dormant',
    rfmScore: { recencyScore: 1, frequencyScore: 2, monetaryScore: 2, combinedScore: '122' },
    daysSinceLastPurchase: 140,
    loyaltyPoints: 120,
    loyaltyTier: 'Bronze',
    churnProbability: 0.91,
    purchaseProbabilityNext30d: 0.12,
    favoriteCategory: 'Accessories & Wallets',
    lastProductPurchased: 'Genuine Leather Bifold Wallet',
    aiExplainability: {
      churnRiskFactors: [
        'Inactive for 140 days',
        'Low historical engagement rate (<5%)',
        'Small historical order value'
      ],
      recommendedAction: 'Low-cost batch email reactivation campaign before marking as inactive',
      suggestedDiscountPercent: 20
    },
    tags: ['Dormant', 'Price Sensitive']
  },
  {
    id: 'cust_06',
    tenantId: 'tenant_aarong_01',
    name: 'Sabrina Chowdhury',
    phone: '+8801799887766',
    email: 'sabrina.c@example.com',
    location: 'Banani, Dhaka',
    registrationDate: '2026-08-13',
    lastPurchaseDate: '2026-08-13',
    totalOrders: 1,
    totalSpent: 2850,
    averageOrderValue: 2850,
    segment: 'New',
    rfmScore: { recencyScore: 5, frequencyScore: 1, monetaryScore: 2, combinedScore: '512' },
    daysSinceLastPurchase: 4,
    loyaltyPoints: 95,
    loyaltyTier: 'Bronze',
    churnProbability: 0.35,
    purchaseProbabilityNext30d: 0.58,
    favoriteCategory: 'Casual Shirts & Polos',
    lastProductPurchased: 'Floral Print Cotton Kurti',
    aiExplainability: {
      churnRiskFactors: ['First-time buyer. 48-hour onboarding window active.'],
      recommendedAction: 'Trigger Day-7 automated post-purchase care tip + ৳200 next order voucher',
      suggestedDiscountPercent: 10
    },
    tags: ['First Time Buyer', 'Onboarding Sequence']
  },
  {
    id: 'cust_07',
    tenantId: 'tenant_aarong_01',
    name: 'Arif Hossain',
    phone: '+8801844556677',
    email: 'arif.h@example.com',
    location: 'Mirpur, Dhaka',
    registrationDate: '2024-11-20',
    lastPurchaseDate: '2025-12-20',
    totalOrders: 1,
    totalSpent: 1200,
    averageOrderValue: 1200,
    segment: 'Lost',
    rfmScore: { recencyScore: 1, frequencyScore: 1, monetaryScore: 1, combinedScore: '111' },
    daysSinceLastPurchase: 240,
    loyaltyPoints: 30,
    loyaltyTier: 'Bronze',
    churnProbability: 0.98,
    purchaseProbabilityNext30d: 0.03,
    favoriteCategory: 'Accessories & Wallets',
    lastProductPurchased: 'Classic Cotton Scarf',
    aiExplainability: {
      churnRiskFactors: ['Over 240 days inactive with zero response to campaigns. Unsubscribed from SMS.'],
      recommendedAction: 'Suppress from SMS/WhatsApp campaigns to prevent marketing budget waste',
      suggestedDiscountPercent: 0
    },
    tags: ['Lost Customer', 'Budget Suppressed']
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_01',
    tenantId: 'tenant_aarong_01',
    sku: 'AR-PANJ-09',
    name: 'Royal Silk Embroidered Panjabi',
    category: 'Panjabi & Traditional',
    price: 4500,
    cost: 2100,
    stock: 48,
    imageUrl: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=200&auto=format&fit=crop&q=80',
    status: 'active',
    repeatPurchaseRate: 34.2,
  },
  {
    id: 'prod_02',
    tenantId: 'tenant_aarong_01',
    sku: 'AR-SAR-44',
    name: 'Muslin Jamdani Saree - Crimson',
    category: 'Saree & Handloom',
    price: 12500,
    cost: 5800,
    stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=200&auto=format&fit=crop&q=80',
    status: 'active',
    repeatPurchaseRate: 41.8,
  },
  {
    id: 'prod_03',
    tenantId: 'tenant_aarong_01',
    sku: 'AR-SHRT-12',
    name: 'Organic Linen Casual Shirt - Sky Blue',
    category: 'Casual Shirts & Polos',
    price: 2400,
    cost: 950,
    stock: 85,
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&auto=format&fit=crop&q=80',
    status: 'active',
    repeatPurchaseRate: 28.6,
  },
  {
    id: 'prod_04',
    tenantId: 'tenant_aarong_01',
    sku: 'AR-KURT-03',
    name: 'Floral Print Cotton Kurti',
    category: 'Designer Kurtis & Fusion',
    price: 2850,
    cost: 1100,
    stock: 62,
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=200&auto=format&fit=crop&q=80',
    status: 'active',
    repeatPurchaseRate: 31.4,
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_9012',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_02',
    customerName: 'Nusrat Jahan',
    customerPhone: '+8801819876543',
    items: [{ productId: 'prod_02', productName: 'Muslin Jamdani Saree - Crimson', quantity: 1, price: 12500 }],
    subtotal: 12500,
    discount: 500,
    tax: 600,
    total: 12600,
    paymentMethod: 'bKash',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    createdAt: '2026-08-11T14:20:00Z',
    isRepeatPurchase: true,
    attributedCampaignId: 'camp_vip_01',
    incrementalRevenue: 12000,
  },
  {
    id: 'ord_9013',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_03',
    customerName: 'Farhan Kabir',
    customerPhone: '+8801911447788',
    items: [{ productId: 'prod_03', productName: 'Organic Linen Casual Shirt - Sky Blue', quantity: 2, price: 2400 }],
    subtotal: 4800,
    discount: 480,
    tax: 216,
    total: 4536,
    paymentMethod: 'Nagad',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    createdAt: '2026-07-27T10:15:00Z',
    isRepeatPurchase: true,
    attributedCampaignId: 'camp_retention_02',
    incrementalRevenue: 4320,
  },
  {
    id: 'ord_9014',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_06',
    customerName: 'Sabrina Chowdhury',
    customerPhone: '+8801799887766',
    items: [{ productId: 'prod_04', productName: 'Floral Print Cotton Kurti', quantity: 1, price: 2850 }],
    subtotal: 2850,
    discount: 0,
    tax: 142,
    total: 2992,
    paymentMethod: 'COD',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    createdAt: '2026-08-13T16:45:00Z',
    isRepeatPurchase: false,
  }
];

export const INITIAL_LOYALTY_LEDGER: LoyaltyLedgerEntry[] = [
  {
    id: 'ledg_001',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_02',
    customerName: 'Nusrat Jahan',
    type: 'earned',
    points: 625,
    balanceAfter: 1650,
    referenceType: 'order',
    referenceId: 'ord_9012',
    note: 'Points earned for Order #ord_9012 (5% loyalty earn rate on ৳12,500)',
    timestamp: '2026-08-11T14:20:00Z'
  },
  {
    id: 'ledg_002',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_03',
    customerName: 'Farhan Kabir',
    type: 'earned',
    points: 240,
    balanceAfter: 680,
    referenceType: 'order',
    referenceId: 'ord_9013',
    note: 'Points earned for Order #ord_9013',
    timestamp: '2026-07-27T10:15:00Z'
  },
  {
    id: 'ledg_003',
    tenantId: 'tenant_aarong_01',
    customerId: 'cust_01',
    customerName: 'Tanvir Ahmed',
    type: 'bonus',
    points: 100,
    balanceAfter: 420,
    referenceType: 'campaign',
    referenceId: 'camp_retention_02',
    note: 'ReBuy AI Win-back automated loyalty booster',
    timestamp: '2026-08-01T09:00:00Z'
  }
];

export const INITIAL_REWARDS: RewardItem[] = [
  {
    id: 'rew_01',
    tenantId: 'tenant_aarong_01',
    title: '৳500 Instant Discount Voucher',
    type: 'fixed_discount',
    value: 500,
    pointsRequired: 500,
    minOrderValue: 2500,
    code: 'REBUY500',
    expiryDays: 30,
    active: true,
    redemptionCount: 142
  },
  {
    id: 'rew_02',
    tenantId: 'tenant_aarong_01',
    title: '15% Off Any Traditional Panjabi',
    type: 'discount_percent',
    value: 15,
    pointsRequired: 350,
    minOrderValue: 3000,
    code: 'PANJABI15',
    expiryDays: 14,
    active: true,
    redemptionCount: 89
  },
  {
    id: 'rew_03',
    tenantId: 'tenant_aarong_01',
    title: 'Free Express Nationwide Delivery',
    type: 'free_shipping',
    value: 150,
    pointsRequired: 150,
    minOrderValue: 1500,
    code: 'FREESHIPBD',
    expiryDays: 45,
    active: true,
    redemptionCount: 310
  }
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'camp_vip_01',
    tenantId: 'tenant_aarong_01',
    name: 'Exclusive VIP Pre-Autumn Showcase',
    targetSegment: 'VIP',
    channel: 'whatsapp',
    status: 'completed',
    messageEn: 'Hello {customer_name}! As our esteemed Platinum VIP, enjoy private early access to the 2026 Jamdani & Silk Handloom Collection before public launch. Use VIP code {discount_code} for complimentary luxury packaging & double loyalty points.',
    messageBn: 'প্রিয় {customer_name}! আমাদের বিশেষ প্ল্যাটিনাম ভিআইপি হিসেবে, সাধারণ উদ্বোধনের পূর্বেই ২০২৬ জামদানি ও রেশম কালেকশন দেখার আমন্ত্রণ রইল। ভিআইপি কোড {discount_code} ব্যবহার করে স্পেশাল প্যাকেজিং ও দ্বিগুণ রিওয়ার্ড পয়েন্ট উপভোগ করুন।',
    selectedLanguage: 'bn',
    offerType: 'bonus_points',
    discountValue: 0,
    discountCode: 'AARONGVIP26',
    sentAt: '2026-08-08T11:00:00Z',
    stats: {
      targetedCount: 420,
      sentCount: 420,
      deliveredCount: 416,
      clickedCount: 298,
      convertedOrders: 114,
      totalRevenueGenerated: 485000,
      campaignCost: 2100, // WhatsApp API cost
      netIncrementalRevenue: 482900,
      roi: 22995,
    }
  },
  {
    id: 'camp_retention_02',
    tenantId: 'tenant_aarong_01',
    name: 'At-Risk Customer 60-Day Win-Back',
    targetSegment: 'At Risk',
    channel: 'whatsapp',
    status: 'active',
    messageEn: 'We miss you, {customer_name}! It has been a while since your last visit. We have reserved an exclusive 15% discount coupon ({discount_code}) on your favorite style, plus your {loyalty_points} loyalty points are ready to redeem!',
    messageBn: 'প্রিয় {customer_name}, অনেক দিন হলো আপনার সাথে দেখা নেই! আপনার পছন্দের পোশাকের জন্য বিশেষ ১৫% ছাড়ের কুপন {discount_code} তৈরি করা হয়েছে। সাথে আপনার জমাকৃত {loyalty_points} রিওয়ার্ড পয়েন্ট আজই রিডিম করুন।',
    selectedLanguage: 'bn',
    offerType: 'discount',
    discountValue: 15,
    discountCode: 'COMEBACK15',
    sentAt: '2026-08-14T09:30:00Z',
    stats: {
      targetedCount: 650,
      sentCount: 650,
      deliveredCount: 638,
      clickedCount: 312,
      convertedOrders: 82,
      totalRevenueGenerated: 278000,
      campaignCost: 3250,
      netIncrementalRevenue: 274750,
      roi: 8453,
    }
  }
];

export const INITIAL_AUTOMATIONS: AutomationWorkflow[] = [
  {
    id: 'flow_01',
    tenantId: 'tenant_aarong_01',
    name: '60-Day Inactive Customer AI Recovery Loop',
    trigger: 'inactive_60_days',
    conditions: [
      { field: 'totalSpent', operator: 'greater_than', value: 3000 },
      { field: 'churnProbability', operator: 'greater_than', value: 0.70 }
    ],
    actions: [
      { step: 1, type: 'generate_coupon', params: { discountPercent: 15, validDays: 7 } },
      { step: 2, type: 'send_whatsapp', params: { template: 'win_back_bengali' } },
      { step: 3, type: 'delay', params: { waitDays: 3 } },
      { step: 4, type: 'send_sms', params: { template: 'reminder_sms' } }
    ],
    active: true,
    triggeredCount: 342,
    convertedCount: 94,
    revenueRecovered: 318000
  },
  {
    id: 'flow_02',
    tenantId: 'tenant_aarong_01',
    name: 'New Customer 7-Day Habit Builder',
    trigger: 'first_purchase',
    conditions: [
      { field: 'totalOrders', operator: 'equals', value: 1 }
    ],
    actions: [
      { step: 1, type: 'grant_points', params: { bonusPoints: 100 } },
      { step: 2, type: 'send_push', params: { title: 'Welcome Gift from Aarong Style', body: '100 bonus loyalty points added!' } }
    ],
    active: true,
    triggeredCount: 512,
    convertedCount: 168,
    revenueRecovered: 412000
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'audit_01',
    tenantId: 'tenant_aarong_01',
    actorName: 'Shahidul Alam',
    actorRole: 'business_owner',
    action: 'CAMPAIGN_LAUNCHED',
    resource: 'camp_retention_02',
    details: 'Dispatched At-Risk Customer 60-Day Win-Back to 650 recipients via WhatsApp',
    ipAddress: '103.145.118.42 (Dhaka, BD)',
    timestamp: '2026-08-14T09:30:00Z'
  },
  {
    id: 'audit_02',
    tenantId: 'tenant_aarong_01',
    actorName: 'ReBuy AI Automation Worker',
    actorRole: 'super_admin',
    action: 'RFM_AUTO_RECALCULATED',
    resource: 'customer_profiles',
    details: 'Recalculated RFM quintiles and churn probabilities for 3,420 customers',
    ipAddress: '10.0.4.12 (Internal VPC)',
    timestamp: '2026-08-17T00:00:00Z'
  }
];

export const INITIAL_WEBHOOKS: WebhookEvent[] = [
  {
    id: 'wh_001',
    source: 'Shopify',
    eventType: 'orders/create',
    payloadSummary: 'Order #1094 for ৳12,600 (Customer: Nusrat Jahan)',
    status: 'processed',
    receivedAt: '2026-08-11T14:20:00Z',
    latencyMs: 12
  },
  {
    id: 'wh_002',
    source: 'Shopify',
    eventType: 'customers/update',
    payloadSummary: 'Customer #8849 updated address to Gulshan-2, Dhaka',
    status: 'processed',
    receivedAt: '2026-08-15T08:10:00Z',
    latencyMs: 9
  }
];
