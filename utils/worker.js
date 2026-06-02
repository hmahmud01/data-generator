const { parentPort, workerData, threadId } = require('worker_threads');
const { faker } = require('@faker-js/faker');

function generateBatch(start, count) {
    const records = [];

    for (let i = 0; i < count; i++) {
        records.push({
            id: faker.string.uuid(),
            name: `Loan ${faker.string.alpha(1).toUpperCase()}`,
            amount: faker.number.int({ min: 100, max: 100000 }),
            timestamp: faker.date.recent().toISOString().split('T')[0]
        });
    }

    return records;
}

console.log(
    `🟢 Worker ${threadId} START → start=${workerData.start}, count=${workerData.count}`
);

const startTime = Date.now();

const result = generateBatch(workerData.start, workerData.count);

const endTime = Date.now();

console.log(
    `🔴 Worker ${threadId} END → generated=${workerData.count}, time=${endTime - startTime}ms`
);

parentPort.postMessage({
    data: result,
    meta: {
        threadId,
        generated: workerData.count
    }
});