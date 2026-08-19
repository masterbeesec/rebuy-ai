import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { CurrencyCode } from '../types';
import { 
  Store, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Gift, 
  Coins, 
  ShoppingBag, 
  X 
} from 'lucide-react';

export const OnboardingModal: React.FC = () => {
  const { showOnboarding, setShowOnboarding, completeOnboarding } = useReBuy();
  const [step, setStep] = useState<number>(1);
  const [businessName, setBusinessName] = useState<string>('Artisan Craft & Leather');
  const [category, setCategory] = useState<'Fashion' | 'Cosmetics' | 'Electronics' | 'Restaurant' | 'Grocery' | 'Services'>('Fashion');
  const [currency, setCurrency] = useState<CurrencyCode>('BDT');
  const [loyaltyEarnRate, setLoyaltyEarnRate] = useState<number>(5);

  if (!showOnboarding) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      completeOnboarding({
        businessName,
        category,
        currency,
        loyaltyEarnRate,
      });
      setStep(1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
              <Store className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Configure New E-Commerce Brand</h2>
              <span className="text-[11px] text-slate-500">Step {step} of 3 • Guided Setup</span>
            </div>
          </div>

          <button
            onClick={() => setShowOnboarding(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2">
          <div className={`h-1.5 rounded-full ${step >= 1 ? 'bg-indigo-600' : 'bg-slate-100'}`} />
          <div className={`h-1.5 rounded-full ${step >= 2 ? 'bg-indigo-600' : 'bg-slate-100'}`} />
          <div className={`h-1.5 rounded-full ${step >= 3 ? 'bg-indigo-600' : 'bg-slate-100'}`} />
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Brand / Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. Aarong Lifestyle"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Business Industry Vertical</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="Fashion">Fashion & Apparel</option>
                  <option value="Cosmetics">Cosmetics & Beauty</option>
                  <option value="Electronics">Electronics & Mobile Gadgets</option>
                  <option value="Restaurant">Restaurant & Cafe</option>
                  <option value="Grocery">Grocery & Daily Essentials</option>
                  <option value="Services">Services & Salon</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Store Primary Currency</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: 'BDT', symbol: '৳', label: 'BDT (Taka)' },
                    { code: 'USD', symbol: '$', label: 'USD (Dollar)' },
                    { code: 'EUR', symbol: '€', label: 'EUR (Euro)' }
                  ].map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code as any)}
                      className={`rounded-xl p-3 text-center border transition ${
                        currency === c.code 
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold' 
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base font-black block">{c.symbol}</span>
                      <span className="text-[11px] block mt-0.5">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Loyalty Points Earn Rate</label>
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-950">
                    <span>Points per {currency === 'BDT' ? '৳100' : '$100'} spend:</span>
                    <span className="text-base text-indigo-600 font-black">{loyaltyEarnRate} Points</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    value={loyaltyEarnRate}
                    onChange={(e) => setLoyaltyEarnRate(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <p className="text-[11px] text-slate-500">
                    Customer receives {loyaltyEarnRate} points on every 100 spent ({loyaltyEarnRate}% effective cashback).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Back
              </button>
            ) : <div />}

            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 transition"
            >
              <span>{step === 3 ? 'Initialize ReBuy Workspace' : 'Continue'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
