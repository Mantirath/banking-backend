const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const noteModel = require('./node.model');
const authRouter = require('../routes/auth.route');
const notesRouter = require('../routes/notes.route');

const app = express();

// Security
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100 // 100 req/user
});
app.use('/api/', limiter);

// Body parser
app.use(express.json({ limit: '10kb' }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/notes', notesRouter);

const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);
module.exports = app;

