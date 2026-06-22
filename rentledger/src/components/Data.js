export const initialShops = [
  { 
    id: 1, 
    name: "Textile Shop", 
    tenant: "Abdul", 
    rent: 12000, 
    dueDate: "10th", 
    status: "paid",
    icon: "shop",
    paymentHistory: [
      { month: "May 2026", datePaid: "2026-05-08" },
      { month: "Apr 2026", datePaid: "2026-04-10" },
      { month: "Mar 2026", datePaid: "2026-03-09" }
    ]
  },
  { 
    id: 2, 
    name: "Hardware Store", 
    tenant: "Suresh", 
    rent: 18000, 
    dueDate: "15th", 
    status: "pending",
    icon: "shop",
    paymentHistory: [
      { month: "Apr 2026", datePaid: "2026-04-15" },
      { month: "Mar 2026", datePaid: "2026-03-14" },
      { month: "Feb 2026", datePaid: "2026-02-15" }
    ]
  },
  { 
    id: 3, 
    name: "Corner Cafe", 
    tenant: "John", 
    rent: 25000, 
    dueDate: "5th", 
    status: "paid",
    icon: "shop",
    paymentHistory: [
      { month: "May 2026", datePaid: "2026-05-02" },
      { month: "Apr 2026", datePaid: "2026-04-05" },
      { month: "Mar 2026", datePaid: "2026-03-05" }
    ]
  },
  { 
    id: 4, 
    name: "Mobile Repair", 
    tenant: "Ravi", 
    rent: 8000, 
    dueDate: "20th", 
    status: "pending",
    icon: "mobile_repair",
    paymentHistory: [
      { month: "Apr 2026", datePaid: "2026-04-20" },
      { month: "Mar 2026", datePaid: "2026-03-21" },
      { month: "Feb 2026", datePaid: "2026-02-19" }
    ]
  }
];
