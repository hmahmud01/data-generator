const express = require('express');
const { generateParallelBatch } = require('./utils/workerPool');

const app = express();
const PORT = 3001;

app.get('/generate', async (req, res) => {
    try {
        const total = parseInt(req.query.total) || 1000;
        const batchSize = parseInt(req.query.batch) || 1000;

        console.log(
            `🌐 API REQUEST START → total=${total}, batch=${batchSize}`
        );

        let generated = 0;

        const allRecords = [];

        while (generated < total) {
            const currentBatchSize = Math.min(
                batchSize,
                total - generated
            );

            const batchData = await generateParallelBatch(
                generated,
                currentBatchSize
            );

            allRecords.push(...batchData);

            generated += currentBatchSize;

            console.log(`📦 Generated → ${generated}/${total}`);
        }

        res.json(allRecords);

        console.log(`✅ API RESPONSE SENT → total=${total}`);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});