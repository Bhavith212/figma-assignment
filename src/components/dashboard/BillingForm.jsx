import React, { useState } from 'react'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry'
]

const CITIES_BY_STATE = {
  Telangana: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Karnataka: ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
  Delhi: ['New Delhi', 'Dwarka', 'Rohini', 'Saket'],
}

export default function BillingForm({ onSave, onCancel }) {
  const [form, setForm] = useState({
    companyName: 'abhigyan',
    email: 'abhigyan.pandey@getreelax.com',
    gstNumber: '',
    panNumber: '',
    premiseHouseNo: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pinCode: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.companyName.trim()) newErrors.companyName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.state) newErrors.state = 'Required'
    if (!form.city) newErrors.city = 'Required'
    if (!form.pinCode.trim()) newErrors.pinCode = 'Required'
    return newErrors
  }

  const handleSubmit = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSave(form)
  }

  const availableCities = CITIES_BY_STATE[form.state] || []

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-1">Review your details</h1>
      <h2 className="text-sm font-semibold text-slate-700 mb-5">Billing Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
        {/* Company Name */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Company Name</label>
          <input
            type="text"
            onChange={handleChange('companyName')}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition ${errors.companyName ? 'border-red-400' : 'border-slate-200'}`}
            placeholder={form.companyName}
          />
          {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Email</label>
          <input
            type="email"
            onChange={handleChange('email')}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
            placeholder={form.email}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* GST Number */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">GST Number <span className="text-slate-400">(Optional)</span></label>
          <input
            type="text"
            value={form.gstNumber}
            onChange={handleChange('gstNumber')}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
            placeholder="GST Number"
          />
        </div>

        {/* PAN Number */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">PAN Number <span className="text-slate-400">(Optional)</span></label>
          <input
            type="text"
            value={form.panNumber}
            onChange={handleChange('panNumber')}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
            placeholder="PAN Number"
          />
        </div>

        {/* Premise/House no. */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Premise/House no.</label>
          <input
            type="text"
            value={form.premiseHouseNo}
            onChange={handleChange('premiseHouseNo')}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
            placeholder="Premise/House no."
          />
        </div>

        {/* Street */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Street</label>
          <input
            type="text"
            value={form.street}
            onChange={handleChange('street')}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
            placeholder="Street"
          />
        </div>

        {/* State */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">State</label>
          <select
            value={form.state}
            onChange={handleChange('state')}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition bg-white ${errors.state ? 'border-red-400' : 'border-slate-200'} ${!form.state ? 'text-slate-400' : 'text-slate-800'}`}
          >
            <option value="">Select state</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
        </div>

        {/* City */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">City</label>
          <select
            value={form.city}
            onChange={handleChange('city')}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition bg-white ${errors.city ? 'border-red-400' : 'border-slate-200'} ${!form.city ? 'text-slate-400' : 'text-slate-800'}`}
          >
            <option value="">Select city</option>
            {availableCities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
        </div>

        {/* Country */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Country</label>
          <input
            type="text"
            value={form.country}
            readOnly
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 text-slate-500 cursor-not-allowed"
          />
        </div>

        {/* Pin Code */}
        <div>
          <label className="block text-xs text-slate-600 mb-1">Pin Code</label>
          <input
            type="text"
            value={form.pinCode}
            onChange={handleChange('pinCode')}
            className={`w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 transition ${errors.pinCode ? 'border-red-400' : 'border-slate-200'}`}
            placeholder="Pincode"
          />
          {errors.pinCode && <p className="text-xs text-red-500 mt-1">{errors.pinCode}</p>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 mt-8">
        <button
          onClick={onCancel}
          className="px-5 py-2 text-sm font-medium text-slate-600 border border-slate-300 rounded-md hover:bg-slate-50 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-5 py-2 text-sm font-semibold text-white bg-brand-500 hover:bg-brand-600 rounded-md transition"
        >
          Save Details
        </button>
      </div>
    </div>
  )
}
