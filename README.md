## Features of Medical Store Management 

### 📦 Inventory Management
- Add, edit, and delete medicines
- Store medicine details (name, buying price, selling price, quantity, expiry date, supplier contact)
- Search and sort medicines
- Low stock alerts (quantity < 10)
- Expiry alerts (expires within 60 days)
- Visual indicators for low stock and expiring medicines

### 📊 Daily Sales Sheet
- Record daily medicine sales
- Auto-fetch selling prices from inventory
- Auto-calculate total amounts
- Automatic inventory deduction
- Edit or delete sale entries
- Download daily sales as CSV
- View all sales in a table format

### 📈 Daily Dashboard
- Total medicines sold today
- Total revenue today
- Total medicines purchased today
- Today's profit calculation
- Interactive bar charts for sales and purchases

### 📅 Monthly Dashboard
- Total sales for the month
- Total purchases for the month
- Monthly profit calculation
- Top 5 selling medicines
- Monthly sales trend (line chart)
- Monthly purchase trend (line chart)
- Pie chart for top 5 medicines

### 🧾 Billing & Invoice Generator
- Select medicines from inventory
- Add multiple items to bill
- Auto-calculate totals
- Generate printable PDF invoices
- Automatic sale recording
- Automatic inventory updates after billing

## File Structure

```
Medical Store/
│
├── index.html              # Home page with navigation
├── inventory.html          # Medicine inventory management
├── sales-sheet.html        # Daily sales recording
├── billing.html            # Invoice generation
├── dashboard-daily.html    # Daily analytics dashboard
├── dashboard-monthly.html  # Monthly analytics dashboard
├── style.css               # All styling
├── app.js                  # Shared JavaScript utilities
└── README.md               # This file
```

## Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Functionality and data management
- **LocalStorage** - Client-side data persistence
- **Chart.js** - Interactive charts and graphs
- **jsPDF** - PDF invoice generation
