const { Worker } = require('worker_threads');
const os = require('os');
const path = require('path');

const THREADS = process.env.THREADS || os.cpus().length;

const workerPath = path.join(__dirname, 'worker.js');

function runWorker(start, count) {
    return new Promise((resolve, reject) => {
        const worker = new Worker(workerPath, {
            workerData: { start, count }
        });

        worker.on('message', (msg) => {
            console.log(
                `⚙️ Worker ${msg.meta.threadId} DONE → records=${msg.meta.generated}`
            );

            resolve(msg.data);
        });

        worker.on('error', reject);
    });
}

async function generateParallelBatch(start, totalBatchSize) {
    const perWorker = Math.ceil(totalBatchSize / THREADS);

    const tasks = [];

    for (let i = 0; i < THREADS; i++) {
        const s = start + i * perWorker;
        const c = Math.min(perWorker, totalBatchSize - i * perWorker);

        if (c > 0) {
            tasks.push(runWorker(s, c));
        }
    }

    const results = await Promise.all(tasks);

    return results.flat();
}

module.exports = { generateParallelBatch };