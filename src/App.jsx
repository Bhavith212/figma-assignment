import React, { useState } from 'react'
import Header from './components/layout/Header'
import BillingForm from './components/dashboard/BillingForm'
import OrderSummary from './components/dashboard/OrderSummary'
import SuccessModal from './components/common/SuccessModal'
import { ArrowLeft } from 'lucide-react'

export default function App() {
  const [showSuccess, setShowSuccess] = useState(false)
  const [showPaymentMsg, setShowPaymentMsg] = useState(false)

  const handleSave = (formData) => {
    console.log('Billing info saved:', formData)
    setShowSuccess(true)
  }

  const handleCancel = () => {
    window.history.back()
  }

  const handleProceed = () => {
    setShowPaymentMsg(true)
    setTimeout(() => setShowPaymentMsg(false), 3000)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />

      <main className="flex-1 px-4 py-6 max-w-5xl mx-auto w-full">
        {/* Back to plans */}
        <button
          onClick={handleCancel}
          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 mb-5 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to plans
        </button>

        {/* Page grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
          {/* Left — Billing Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
            <BillingForm onSave={handleSave} onCancel={handleCancel} />
          </div>

          {/* Right — Order Summary */}
          <div>
            <OrderSummary onProceed={handleProceed} />
          </div>
        </div>

        {/* Payment toast */}
        {showPaymentMsg && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg z-50">
            Redirecting to payment gateway...
          </div>
        )}
      </main>

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </div>
  )
}
