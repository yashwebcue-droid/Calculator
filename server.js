const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ==================== API ROUTES ====================

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Compound Interest API
app.post('/api/calculate/compound-interest', (req, res) => {
    try {
        const { principal, rate, time, frequency } = req.body;
        const n = frequency || 12; // Monthly by default
        const r = rate / 100;
        const amount = principal * Math.pow(1 + r / n, n * time);
        const interest = amount - principal;

        res.json({
            success: true,
            result: {
                principal: principal,
                amount: Math.round(amount * 100) / 100,
                interest: Math.round(interest * 100) / 100,
                rate: rate,
                time: time,
                frequency: n
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// BMI Calculator API
app.post('/api/calculate/bmi', (req, res) => {
    try {
        const { weight, height } = req.body;
        const heightM = height / 100;
        const bmi = weight / (heightM * heightM);

        let category;
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';

        res.json({
            success: true,
            result: {
                bmi: Math.round(bmi * 10) / 10,
                category: category,
                weight: weight,
                height: height
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Unit Conversion API
app.post('/api/convert/unit', (req, res) => {
    try {
        const { value, from, to, type } = req.body;

        const conversions = {
            'temperature': {
                'C-F': v => v * 9 / 5 + 32,
                'F-C': v => (v - 32) * 5 / 9,
                'C-K': v => v + 273.15,
                'K-C': v => v - 273.15
            },
            'length': {
                'm-ft': v => v * 3.28084,
                'ft-m': v => v / 3.28084,
                'cm-in': v => v / 2.54,
                'in-cm': v => v * 2.54
            },
            'weight': {
                'kg-lb': v => v * 2.20462,
                'lb-kg': v => v / 2.20462,
                'g-oz': v => v / 28.3495,
                'oz-g': v => v * 28.3495
            }
        };

        const key = `${from}-${to}`;
        const converter = conversions[type]?.[key];

        if (converter) {
            res.json({
                success: true,
                result: {
                    original: value,
                    converted: Math.round(converter(value) * 1000000) / 1000000,
                    from: from,
                    to: to
                }
            });
        } else {
            res.status(400).json({ success: false, error: 'Conversion not supported' });
        }
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
});

// Serve the main calculator page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Catch-all route for SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════════╗
    ║     🧮 Calculator Site Server Running      ║
    ╠════════════════════════════════════════════╣
    ║  Local:   http://localhost:${PORT}            ║
    ║  API:     http://localhost:${PORT}/api/health ║
    ╚════════════════════════════════════════════╝
    `);
});

module.exports = app;
