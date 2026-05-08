# ⚡ Node.js API Performance Benchmarker

A specialized backend utility designed to measure the latency and reliability of distributed API endpoints under concurrent load. 

## 🛠 Advanced Features
- **High-Resolution Timing**: Uses `process.hrtime()` for nanosecond-level precision in performance metrics, far exceeding the accuracy of `Date.now()`.
- **Parallel Task Batching**: Leverages `Promise.all` to simulate concurrent traffic spikes and test server throughput.
- **Statistical Aggregation**: Automatically calculates average latency and success/fail ratios across multiple test iterations.
- **Resilient Error Mapping**: Handles network timeouts and DNS failures gracefully without halting the benchmark suite.

## 🚀 Setup & Usage
1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   npm install express axios
   ```
2. **Run**:
   ```bash
   node server.js
   ```
3. **Trigger a Test**:
   Send a `POST` request to `/api/benchmark`:
   ```json
   {
     "url": "https://github.com",
     "requests": 10
   }
   ```

## 📜 Technical Logic
This project focuses on **Latency Analysis**. By bypassing standard date objects and interacting directly with the Node.js process timer, it provides accurate data for identifying performance bottlenecks in microservices. It is built to be "fail-soft," ensuring that intermittent network errors are recorded as data points rather than system crashes.

## License
MIT
