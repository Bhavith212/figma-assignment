import React from 'react'
import { CheckCircle2, X } from 'lucide-react'

export default function SuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8 relative text-center animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-2">Details Saved!</h2>
        <p className="text-sm text-slate-500 mb-6">
          Your billing information has been saved successfully. You can now proceed to payment.
        </p>

        <button
          onClick={onClose}
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm py-2.5 rounded-lg transition"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
