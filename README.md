# Reelax – Billing & Checkout Page

A pixel-perfect React implementation of the Reelax billing/checkout UI built with Vite + Tailwind CSS.

## 🚀 Live Demo
Deploy to Vercel or Netlify after cloning.

## 🛠 Tech Stack
- **Build Engine**: Vite
- **Framework**: React 18
- **Styling**: Tailwind CSS v3 (utility-first, custom design tokens)
- **Icons**: Lucide React
- **Font**: DM Sans (Google Fonts)

## ⚙️ How to Run Locally

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd reelax-assignment

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open http://localhost:5173 in your browser.

## 📁 Project Structure

```
src/
├── assets/                    # SVGs, logos
├── components/
│   ├── common/
│   │   └── SuccessModal.jsx   # Confirmation modal
│   ├── layout/
│   │   └── Header.jsx         # Top navigation bar
│   └── dashboard/
│       ├── BillingForm.jsx    # Billing info form with validation
│       └── OrderSummary.jsx   # Order summary + coupon + wallet
├── App.jsx                    # Root component & layout
├── index.css                  # Tailwind directives + global styles
└── main.jsx                   # React DOM entry point
```

## ✨ Features
- Responsive layout (mobile → tablet → desktop)
- Form validation with inline error messages
- Interactive coupon selection (WELCOME20, ANNUAL50)
- Wallet balance toggle
- Dynamic order total calculation with 18% GST
- Success modal on form save
- Toast notification on payment initiation
