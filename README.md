# ⚡ EV Savings Calculator

A responsive web application that helps users calculate and compare the running costs of a petrol car versus an Electric Vehicle (EV). Built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies.

![EV Savings Calculator](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-00e5a0?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Complete-00b8ff?style=for-the-badge)

---

## 🚀 Live Demo

Open `index.html` in any browser — no server needed!

---

## 📸 Features

- 🔢 **Input Form** — Enter daily distance, fuel prices, EV efficiency, and more
- 💰 **Savings Summary** — Monthly, Yearly, and 5-Year savings at a glance
- 🌿 **CO₂ Reduction** — See your annual carbon footprint reduction
- 📊 **Comparison Table** — Side-by-side petrol vs EV monthly cost breakdown
- 📈 **Bar Chart** — Visual 5-year cost comparison (no libraries, pure CSS/JS)
- 🎉 **Smart Verdict** — Personalized recommendation based on your inputs
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile

---

## 🗂️ Project Structure

```
ev-savings-calculator/
│
├── index.html       ← Main HTML structure
├── style.css        ← All styling (dark theme, animations, responsive)
├── script.js        ← Calculator logic and DOM manipulation
└── README.md        ← Project documentation
```

---

## 🛠️ How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ev-savings-calculator.git
   ```

2. **Open the project folder**
   ```bash
   cd ev-savings-calculator
   ```

3. **Open in browser**
   ```bash
   open index.html
   # or just double-click index.html
   ```

No installation. No build step. No internet required (except for Google Fonts).

---

## 🧮 How the Calculator Works

### Petrol Cost
```
Daily Petrol Cost = (Distance / Mileage) × Petrol Price
Monthly Fuel Cost = Daily Cost × 30
Total Monthly     = Fuel Cost + ₹2000 (avg maintenance)
```

### EV Cost
```
Daily EV Cost     = (Distance / Efficiency) × Electricity Rate
Monthly EV Cost   = Daily Cost × 30
Total Monthly     = EV Cost + User-entered Maintenance
```

### Savings
```
Monthly Savings   = Total Petrol Monthly - Total EV Monthly
Yearly Savings    = Monthly Savings × 12
5-Year Savings    = Yearly Savings × 5
```

### CO₂ Reduction
```
CO₂/Year = (Distance / Mileage) × 365 × 2.3 kg
(Based on ~2.3 kg CO₂ emitted per litre of petrol burned)
```

---

## 📋 Sample Input Values

| Field | Example Value |
|-------|--------------|
| Daily Distance | 40 km |
| Petrol Mileage | 15 km/litre |
| Petrol Price | ₹105/litre |
| EV Efficiency | 6 km/kWh |
| Electricity Cost | ₹8/kWh |
| EV Maintenance | ₹500/month |

---

## 🎨 Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure & semantics |
| CSS3 | Styling, animations, responsive layout |
| Vanilla JavaScript | Calculator logic, DOM manipulation |
| Google Fonts | Typography (Syne + DM Sans) |

---

## 🌱 Why This Project?

India is rapidly transitioning to electric vehicles. Tools that help people understand the **financial and environmental benefits** of EVs are essential for driving adoption. This calculator makes that comparison simple, visual, and accessible to everyone.

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 👤 Author

Made as a one-day web development project.  
Feel free to fork, improve, and share! 🚀

---

> "The best time to switch to an EV was yesterday. The second best time is today." ⚡
