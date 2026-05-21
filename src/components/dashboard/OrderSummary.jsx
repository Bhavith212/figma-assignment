import React, { useState } from 'react'
import { RefreshCw, Wallet, Tag, ChevronUp, ChevronDown, Circle, CheckCircle2 } from 'lucide-react'

const COUPONS = {
  WELCOME20: { label: '20% off on your first month', discount: 0.20 },
  ANNUAL50: { label: '50% off on annual plans', discount: 0.50 },
}

const BASE_PRICE = 14999

export default function OrderSummary({ onProceed }) {
  const [walletApplied, setWalletApplied] = useState(false)
  const [couponOpen, setCouponOpen] = useState(true)
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('WELCOME20')
  const [couponError, setCouponError] = useState('')

  const WALLET_BALANCE = 500

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (COUPONS[code]) {
      setAppliedCoupon(code)
      setCouponInput('')
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code')
    }
  }

  const selectCoupon = (code) => {
    setAppliedCoupon(code)
    setCouponError('')
  }

  const discountAmount = appliedCoupon ? BASE_PRICE * COUPONS[appliedCoupon].discount : 0
  const walletDeduction = walletApplied ? WALLET_BALANCE : 0
  const subtotal = BASE_PRICE - discountAmount - walletDeduction
  const tax = subtotal * 0.18
  const total = subtotal + tax

  const fmt = (n) =>
    n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="space-y-4">
      {/* Plan card */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
        <h2 className="text-base font-bold text-slate-900 mb-4">Order Summary</h2>

        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900">₹4,999</span>
              <span className="text-sm text-slate-500">/month</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Includes 5,000 credits/mo.</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-semibold text-brand-500 uppercase tracking-wide">Selected Plan</p>
            <p className="text-base font-bold text-slate-900">Startup</p>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2 text-sm font-medium text-brand-500 hover:bg-brand-50 transition">
          <RefreshCw className="w-3.5 h-3.5" />
          Upgrade to Growth Plan
        </button>
      </div>

      {/* Wallet + Coupon */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
        {/* Wallet */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-slate-500" />
            <div>
              <p className="text-sm font-semibold text-slate-800">Wallet Balance</p>
              <p className="text-xs text-slate-400">₹{WALLET_BALANCE}.00 available</p>
            </div>
          </div>
          <button
            onClick={() => setWalletApplied((p) => !p)}
            className={`text-sm font-semibold transition ${walletApplied ? 'text-green-600' : 'text-brand-500 hover:text-brand-700'}`}
          >
            {walletApplied ? 'Applied ✓' : 'Apply'}
          </button>
        </div>

        <hr className="border-slate-100" />

        {/* Coupon section */}
        <div>
          <button
            onClick={() => setCouponOpen((p) => !p)}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
              <Tag className="w-4 h-4 text-slate-500" />
              Apply Coupon
            </div>
            {couponOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {couponOpen && (
            <div className="mt-3 space-y-3">
              {/* Coupon input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => { setCouponInput(e.target.value); setCouponError('') }}
                  placeholder="Enter coupon code"
                  className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-3 py-2 text-sm font-semibold text-brand-500 border border-brand-200 rounded-md hover:bg-brand-50 transition"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-xs text-red-500">{couponError}</p>}

              {/* Available coupons */}
              {Object.entries(COUPONS).map(([code, { label }]) => {
                const isSelected = appliedCoupon === code
                return (
                  <button
                    key={code}
                    onClick={() => selectCoupon(code)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition text-left ${
                      isSelected
                        ? 'border-brand-400 bg-brand-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="text-sm font-semibold text-slate-800">{code}</span>
                      <span className="text-xs text-slate-500 ml-2">{label}</span>
                    </div>
                    {isSelected ? (
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Totals */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span className="font-medium text-slate-800">₹{fmt(subtotal)}</span>
        </div>
        {appliedCoupon && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount ({COUPONS[appliedCoupon].label.split(' ')[0]})</span>
            <span>- ₹{fmt(discountAmount)}</span>
          </div>
        )}
        {walletApplied && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Wallet</span>
            <span>- ₹{fmt(walletDeduction)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm text-slate-600">
          <span>Tax (18% GST)</span>
          <span className="font-medium text-slate-800">₹{fmt(tax)}</span>
        </div>

        <hr className="border-slate-100 my-1" />

        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-slate-900">Total due today</span>
          <span className="text-xl font-bold text-brand-500">₹{fmt(total)}</span>
        </div>

        <button
          onClick={onProceed}
          className="w-full mt-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm py-3 rounded-lg transition"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  )
}
