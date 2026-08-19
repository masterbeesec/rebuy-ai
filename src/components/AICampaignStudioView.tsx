import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { CustomerSegment, CampaignChannel } from '../types';
import { 
  Sparkles, 
  Send, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  Globe, 
  Check, 
  Copy, 
  DollarSign, 
  TrendingUp,
  Tag,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

export const AICampaignStudioView: React.FC = () => {
  const { 
    currentTenant, 
    customers, 
    campaigns, 
    createCampaign, 
    dispatchCampaign, 
    generateAICampaignCopy 
  } = useReBuy();

  const [campaignName, setCampaignName] = useState<string>('Eid Special VIP Handloom Preview');
  const [targetSegment, setTargetSegment] = useState<CustomerSegment | 'All'>('VIP');
  const [channel, setChannel] = useState<CampaignChannel>('whatsapp');
  const [promptTopic, setPromptTopic] = useState<string>('Exclusive festive Eid preview for VIP members with double loyalty points and 15% discount');
  const [tone, setTone] = useState<string>('Luxury & VIP');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'bn'>('bn');
  const [discountPercent, setDiscountPercent] = useState<number>(15);
  const [discountCode, setDiscountCode] = useState<string>('EIDVIP15');

  const [generatedEn, setGeneratedEn] = useState<string>(
    'Dear {customer_name}! 🌙 Celebrate this festive season with our Royal Silk Handloom Collection. Use your private code {discount_code} for 15% OFF plus double loyalty points on your next purchase! Redeem: {store_url}'
  );
  const [generatedBn, setGeneratedBn] = useState<string>(
    'প্রিয় {customer_name}! 🌙 ঈদ উপলক্ষে আমাদের রয়্যাল সিল্ক হ্যান্ডলুম কালেকশনে উপভোগ করুন বিশেষ ১৫% ছাড় ও ডাবল রিওয়ার্ড পয়েন্ট! কুপন কোড: {discount_code}। এখনই অর্ডার করুন: {store_url}'
  );

  const [copied, setCopied] = useState<boolean>(false);

  // Audience size calculation
  const audienceCount = customers.filter(c => targetSegment === 'All' || c.segment === targetSegment).length || 240;
  const estimatedCost = channel === 'whatsapp' ? audienceCount * 5 : channel === 'sms' ? audienceCount * 0.5 : 50;
  const estimatedRecoveredRevenue = Math.round(audienceCount * 0.28 * 3400);
  const estimatedNet = estimatedRecoveredRevenue - estimatedCost;

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateAICampaignCopy(promptTopic, tone, selectedLanguage, 'Royal Silk Panjabi & Jamdani Saree');
      setGeneratedEn(result.en);
      setGeneratedBn(result.bn);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    const textToCopy = selectedLanguage === 'bn' ? generatedBn : generatedEn;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCreateAndLaunch = () => {
    createCampaign({
      name: campaignName,
      targetSegment,
      channel,
      status: 'active',
      messageEn: generatedEn,
      messageBn: generatedBn,
      selectedLanguage,
      offerType: 'discount',
      discountValue: discountPercent,
      discountCode,
      stats: {
        targetedCount: audienceCount,
        sentCount: 0,
        deliveredCount: 0,
        clickedCount: 0,
        convertedOrders: 0,
        totalRevenueGenerated: 0,
        campaignCost: estimatedCost,
        netIncrementalRevenue: 0,
        roi: 0,
      }
    });

    // Auto-dispatch simulation
    setTimeout(() => {
      if (campaigns.length > 0) {
        dispatchCampaign(campaigns[0].id);
      }
    }, 400);
  };

  const currentPreviewMessage = (selectedLanguage === 'bn' ? generatedBn : generatedEn)
    .replace('{customer_name}', 'Tanvir Ahmed')
    .replace('{discount_code}', discountCode)
    .replace('{loyalty_points}', '420')
    .replace('{store_url}', currentTenant.shopifyStoreUrl || 'aarongstyle.com/vip');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            AI Campaign & Copy Studio (Bilingual)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Generate high-converting retention marketing messages in English and Bengali (বাংলা). Optimized for WhatsApp, SMS, Push, and Email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form & AI Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Campaign Configuration
            </h2>

            {/* Campaign Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Campaign Title</label>
              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Target Segment & Channel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Segment</label>
                <select
                  value={targetSegment}
                  onChange={(e) => setTargetSegment(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="All">All Customers ({customers.length})</option>
                  <option value="VIP">Champions / VIP ({customers.filter(c => c.segment === 'VIP').length})</option>
                  <option value="Loyal">Loyal Customers ({customers.filter(c => c.segment === 'Loyal').length})</option>
                  <option value="Potential VIP">Potential VIP ({customers.filter(c => c.segment === 'Potential VIP').length})</option>
                  <option value="At Risk">At Risk (Win-back) ({customers.filter(c => c.segment === 'At Risk').length})</option>
                  <option value="Dormant">Dormant ({customers.filter(c => c.segment === 'Dormant').length})</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Channel</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    className={`flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-bold transition ${
                      channel === 'whatsapp' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('sms')}
                    className={`flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-bold transition ${
                      channel === 'sms' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>SMS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-bold transition ${
                      channel === 'email' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email</span>
                  </button>
                </div>
              </div>
            </div>

            {/* AI Generator Prompt & Tone */}
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>AI Prompt & Strategic Objective</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPromptTopic('Eid Special Collection VIP preview with double points')}
                    className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700 border border-indigo-200 hover:bg-indigo-50"
                  >
                    Eid Preset
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromptTopic('60-Day Inactive win-back with 15% discount code and points reminder')}
                    className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700 border border-indigo-200 hover:bg-indigo-50"
                  >
                    Win-Back Preset
                  </button>
                </div>
              </div>

              <textarea
                value={promptTopic}
                onChange={(e) => setPromptTopic(e.target.value)}
                rows={2}
                className="w-full rounded-xl border border-indigo-200 bg-white p-2.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                placeholder="Describe your retention campaign offer..."
              />

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Tone of Voice</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="Luxury & VIP">Luxury & VIP</option>
                    <option value="Celebratory & Festive">Celebratory & Festive (Eid)</option>
                    <option value="Urgent & Exclusive">Urgent & Exclusive</option>
                    <option value="Warm & Personal">Warm & Personal</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-50 transition"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                    <span>{isGenerating ? 'Generating...' : 'Regenerate Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Generated Output Tabs (English vs Bengali) */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">Generated Copy</span>
                  <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setSelectedLanguage('bn')}
                      className={`rounded-md px-2.5 py-0.5 ${
                        selectedLanguage === 'bn' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                      }`}
                    >
                      বাংলা (Bengali)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedLanguage('en')}
                      className={`rounded-md px-2.5 py-0.5 ${
                        selectedLanguage === 'en' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <textarea
                value={selectedLanguage === 'bn' ? generatedBn : generatedEn}
                onChange={(e) => selectedLanguage === 'bn' ? setGeneratedBn(e.target.value) : setGeneratedEn(e.target.value)}
                rows={4}
                className="mt-2.5 w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none font-sans leading-relaxed"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Dynamic tokens: <code className="text-indigo-600">{'{customer_name}'}</code>, <code className="text-indigo-600">{'{discount_code}'}</code>, <code className="text-indigo-600">{'{loyalty_points}'}</code>, <code className="text-indigo-600">{'{store_url}'}</code>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Phone Preview & ROI Projection */}
        <div className="lg:col-span-5 space-y-5">
          {/* Channel Message Mockup */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                {channel === 'whatsapp' ? 'WhatsApp Chat Preview' : channel === 'sms' ? 'SMS Preview' : 'Email Preview'}
              </span>
              <span className="text-[10px] rounded bg-emerald-100 text-emerald-800 px-1.5 py-0.5 font-bold">
                Recipient: Tanvir Ahmed
              </span>
            </div>

            {/* Mobile Chat Mockup Frame */}
            <div className="rounded-2xl bg-slate-900 p-3 text-white shadow-inner">
              <div className="rounded-xl bg-[#075E54] p-2 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-emerald-300 text-slate-900 flex items-center justify-center font-bold text-[10px]">
                    AR
                  </div>
                  <div>
                    <div className="font-bold text-[11px]">{currentTenant.name}</div>
                    <div className="text-[9px] text-emerald-200">Verified Business Account</div>
                  </div>
                </div>
                <span className="text-[9px] text-emerald-200">10:42 AM</span>
              </div>

              <div className="mt-3 bg-[#DCF8C6] text-slate-900 p-3 rounded-lg text-xs leading-relaxed shadow-xs">
                {currentPreviewMessage}
                <div className="mt-2 text-[9px] text-right text-slate-500">
                  10:42 AM • Delivered ✓✓
                </div>
              </div>
            </div>
          </div>

          {/* Financial ROI Projection Card */}
          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
              Projected Campaign Economics
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white p-3 border border-indigo-100">
                <span className="text-[10px] text-slate-500 block">Target Audience</span>
                <span className="text-base font-bold text-slate-900">{audienceCount} customers</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{targetSegment} segment</span>
              </div>

              <div className="rounded-xl bg-white p-3 border border-indigo-100">
                <span className="text-[10px] text-slate-500 block">Estimated Cost</span>
                <span className="text-base font-bold text-rose-600">{currentTenant.currencySymbol}{estimatedCost}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">{channel} API rate</span>
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-800 block font-medium">Estimated Recovered Sales</span>
                <span className="text-lg font-black text-emerald-700">
                  {currentTenant.currencySymbol}{estimatedRecoveredRevenue.toLocaleString()}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-800 block font-medium">Estimated Net ROI</span>
                <span className="text-base font-black text-emerald-700">
                  {Math.round((estimatedNet / estimatedCost) * 100)}%
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCreateAndLaunch}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition"
            >
              <Send className="h-4 w-4" />
              <span>Launch Campaign via Redis Queue</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
