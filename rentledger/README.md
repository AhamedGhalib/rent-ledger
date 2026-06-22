# 🏪 Rent Ledger

A simple rent payment tracker for property owners managing multiple shops.

---

## What it does

- View all your shops in one clean dashboard
- See which tenants have paid and which are pending for the current month
- Mark rent as paid with one click
- Track full payment history with dates and amounts
- Add new shops or edit existing tenant details

---

## Getting Started

**1. Clone the project**
```bash
git clone <your-repo-url>
cd rent-ledger/rentledger
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the dev server**
```bash
npm run dev
```

**4. Open in your browser**
```
http://localhost:5173
```

---

## Project Structure

```
src/
├── assets/              # Shop images
├── components/
│   ├── data.js          # Shop data (add your shops here)
│   ├── ShopCard.jsx     # Shop row in the dashboard
│   ├── ShopDetail.jsx   # Detailed view with payment history
│   ├── AddShopModal.jsx # Form to add a new shop
│   └── EditShopModal.jsx# Form to edit shop details
├── App.jsx              # Routes and app logic
└── index.css            # All styles
```

---

## Adding Your Own Shops

Open `src/components/data.js` and add entries to the `initialShops` array:

```js
{
  id: 5,
  name: "Your Shop Name",
  tenant: "Tenant Name",
  rent: 10000,
  dueDate: "1st",
  icon: "shop",         // "shop" or "mobile_repair"
  paymentHistory: []
}
```

---

## Tech Stack

- **React** — UI
- **React Router DOM** — Page navigation
- **Vite** — Build tool
- **Vanilla CSS** — Styling
