# Calculator Site

A comprehensive calculator suite with 100+ calculators for Finance, Health, Cooking, and Unit Conversions.

## Features

- 💰 **Finance Calculators**: Compound Interest, CAGR, SIP, Loan, Mortgage, APY, and more
- 🏥 **Health Calculators**: BMI, BMR, Steps Counter, Pregnancy Calculator, WHR
- 🍳 **Cooking Converters**: Air Fryer, Cups to Grams, Oven Temps, Butter Converter
- 📐 **Unit Converters**: Temperature, Length, Weight, Area, Volume, Energy, and more
- 🎨 **Dark/Light Theme**: Toggle between themes
- 📱 **Responsive Design**: Works on all devices

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or start production server
npm start
```

Then open http://localhost:3000

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/calculate/compound-interest` | POST | Calculate compound interest |
| `/api/calculate/bmi` | POST | Calculate BMI |
| `/api/convert/unit` | POST | Unit conversion |

### Example API Usage

```javascript
// Compound Interest
fetch('/api/calculate/compound-interest', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    principal: 10000,
    rate: 8,
    time: 5,
    frequency: 12
  })
});

// BMI Calculation
fetch('/api/calculate/bmi', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    weight: 70,
    height: 170
  })
});
```

## Deployment

### Deploy to Render (Recommended)

1. Push to GitHub
2. Go to [render.com](https://render.com)
3. Create New Web Service
4. Connect your GitHub repo
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`

### Deploy to Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Project Structure

```
compound-interest-calculator/
├── public/              # Frontend files
│   └── index.html       # Main calculator page
├── server.js            # Express backend server
├── package.json         # Dependencies
├── .gitignore           # Git ignore file
├── vercel.json          # Vercel config
├── render.yaml          # Render config
└── README.md            # This file
```

## License

MIT License
