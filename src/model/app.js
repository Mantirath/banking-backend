const express = require('express');
const noteModel = require('./node.model');
const authRouter = require('../routes/auth.route');
const app = express();

app.use(express.json());

app.use('/api/auth', authRouter);

app.get('/notes', async (req, res) => {
    try {
        const notes = await noteModel.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = app;

