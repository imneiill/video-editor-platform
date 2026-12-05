import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;
// Middlewares
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Basic route
app.get('/', (req, res) => {
    res.json({
        message: 'Video Editor Platform API',
        version: '1.0.0',
        status: 'running'
    });
});
// API routes placeholder
app.get('/api/packages', (req, res) => {
    res.json({
        success: true,
        data: []
    });
});
app.get('/api/portfolio', (req, res) => {
    res.json({
        success: true,
        data: []
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});
