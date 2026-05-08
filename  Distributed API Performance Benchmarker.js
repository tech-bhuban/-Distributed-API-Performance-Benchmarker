
const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Helper: Precise timer for performance auditing
const getDurationInMs = (start) => {
    const NS_PER_SEC = 1e9;
    const NS_TO_MS = 1e6;
    const diff = process.hrtime(start);
    return (diff[0] * NS_PER_SEC + diff[1]) / NS_TO_MS;
};

app.post('/api/benchmark', async (req, res) => {
    const { url, requests = 5 } = req.body;

    if (!url) return res.status(400).json({ error: 'Target URL is required' });

    console.log(`🚀 Starting benchmark for: ${url} (${requests} iterations)`);

    const tasks = Array.from({ length: requests }).map(async (_, i) => {
        const start = process.hrtime();
        try {
            await axios.get(url, { timeout: 5000 });
            return { id: i + 1, success: true, time: getDurationInMs(start).toFixed(2) + 'ms' };
        } catch (err) {
            return { id: i + 1, success: false, error: err.code || 'TIMEOUT' };
        }
    });

    try {
        const results = await Promise.all(tasks);
        
        // Advanced: Calculating Aggregates
        const successful = results.filter(r => r.success);
        const avgLatency = successful.length 
            ? (successful.reduce((acc, curr) => acc + parseFloat(curr.time), 0) / successful.length).toFixed(2) 
            : 0;

        res.json({
            target: url,
            iterations: requests,
            averageLatency: avgLatency + 'ms',
            successRate: ((successful.length / requests) * 100).toFixed(0) + '%',
            rawResults: results
        });
    } catch (error) {
        res.status(500).json({ error: 'Benchmark execution failed' });
    }
});

app.get('/', (req, res) => {
    res.send('<h2>⚡ API Load & Performance Benchmarker</h2><p>POST JSON to <code>/api/benchmark</code> with <code>url</code> and <code>requests</code> count.</p>');
});

app.listen(PORT, () => console.log(`Performance tool active on port ${PORT}`));
