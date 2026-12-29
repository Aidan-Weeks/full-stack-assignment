import express from 'express';
import { sensorData } from './sensorData';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

const MAX_READINGS = 100;   // the processor sends 1 per second, so only keep the latest 100

// Get all readings
router.get('/', (req, res) => {
    res.json(sensorData);
});

// Get one reading
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const reading = sensorData.readings.find(reading => reading.id === id);
    if (!reading) {
        return res.status(404).json({ status: 404, message: 'Reading not found' });
    }
    return res.status(200).json(reading);
});

// Add a reading - processor.py sends here once a second
router.post('/', (req, res) => {
    const { deviceId, time, sampleCount, avgAccel, avgGyro, maxAccel, moving } = req.body;
    const newReading = {
        id: uuidv4(),
        deviceId,
        time,
        sampleCount,
        avgAccel,
        avgGyro,
        maxAccel,
        moving,
        created_at: new Date().toISOString()
    };
    sensorData.readings.push(newReading);

    // remove the oldest reading once the list is full, so memory doesn't keep growing
    if (sensorData.readings.length > MAX_READINGS) {
        sensorData.readings.shift();
    }
    sensorData.total_results = sensorData.readings.length;

    res.status(201).json(newReading);
});

// Delete a reading
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const readingIndex = sensorData.readings.findIndex(reading => reading.id === id);
    if (readingIndex === -1) {
        return res.status(404).json({ status: 404, message: 'Reading not found' });
    }
    sensorData.readings.splice(readingIndex, 1);
    res.status(204).send();
    sensorData.total_results--;
});

export default router;