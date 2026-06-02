# 🚀 Node.js Multi-Core NDJSON Data Generator API

A high-performance **data generation service** built with Node.js that streams **millions of records** using:

* ⚡ Multi-core processing (Worker Threads)
* 🔄 NDJSON streaming (memory-safe)
* 🎲 Random data generation via Faker
* 🐳 Fully Dockerized setup
* 📦 Batch-based generation

---

## 📌 Features

* Generate **millions of records safely**
* Uses **NDJSON (Newline Delimited JSON)** for streaming
* **Backpressure-aware** response handling
* Multi-core parallelism using worker threads
* Batch-controlled data generation
* Docker & docker-compose ready
* Detailed logging per worker and batch

---

## 📁 Project Structure

```
project/
│
├── server.js
├── package.json
├── Dockerfile
├── docker-compose.yml
│
└── utils/
    ├── worker.js
    └── workerPool.js
```

---

## ⚙️ Installation (Local)

### 1. Clone the repository

```
git clone <your-repo-url>
cd project
```

### 2. Install dependencies

```
npm install
```

### 3. Run the server

```
node server.js
```

---

## 🌐 API Usage

### Endpoint

```
GET /generate
```

### Query Params

| Param | Description               | Default |
| ----- | ------------------------- | ------- |
| total | Total records to generate | 100000  |
| batch | Records per batch         | 5000    |

---

### Example Request

```
curl "http://localhost:3000/generate?total=1000000&batch=10000"
```

---

## 📤 Output Format (NDJSON)

```
{"name":"John Doe","age":45,"id":"uuid-1","index":0}
{"name":"Jane Smith","age":32,"id":"uuid-2","index":1}
{"name":"Alex Brown","age":28,"id":"uuid-3","index":2}
```

---

## ⚡ How It Works

1. API receives request
2. Splits workload into batches
3. Each batch is distributed across CPU cores
4. Workers generate data in parallel
5. Data is streamed back as NDJSON

---

## 🧠 Worker Thread Flow

```
Request → Batch → Worker Pool → Parallel Workers → Stream Response
```

Each worker:

* Receives start index + count
* Generates data using Faker
* Returns chunk + metadata

---

## 📊 Logging Example

```
🌐 API REQUEST START → total=1000000, batch=10000

🚀 Batch START → start=0, size=10000
➡️ Assigning Worker → start=0, count=2500

🟢 Worker 1 START → start=0, count=2500
🔴 Worker 1 END → generated=2500, time=120ms

📦 Sent so far → 10000/1000000
```

---

## 🐳 Docker Setup

### 1. Build Image

```
docker build -t data-generator .
```

### 2. Run Container

```
docker run -p 3001:3001 data-generator
```

---

## 🐳 Docker Compose

### Start Service

```
docker-compose up --build
```

### Scale Service

```
docker-compose up --scale data-generator=3
```

---

## ⚠️ Important Notes

### Memory Safety

* Uses streaming → no large memory usage

### NDJSON Advantage

* Easily pipe into:

  * MongoDB
  * Kafka
  * RabbitMQ

### CPU Usage

* Faker is CPU intensive
* Adjust:

  * batch size
  * worker count

---

## 🔧 Configuration

### Environment Variables

| Variable | Description               |
| -------- | ------------------------- |
| NODE_ENV | production / development  |
| THREADS  | override CPU worker count |

---

## 🚀 Performance Tips

* Use **batch size: 5k–20k**
* Use SSD for high throughput
* Avoid too many concurrent requests
* Consider gzip compression for network efficiency

---

## 🔥 Future Improvements

* Worker thread pooling (reuse workers)
* RabbitMQ/Kafka integration
* MongoDB bulk ingestion
* Rate limiting & authentication
* Metrics (Prometheus + Grafana)

---

## 🧪 Testing

```
curl "http://localhost:3001/generate?total=100000&batch=5000"
```

Or use load testing tools:

* autocannon
* k6

---

## 📜 License

MIT

---

## 👨‍💻 Author

Hasan Mahmud

---
