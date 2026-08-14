import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import usersRouter from './routes/users.js';
import teamsRouter from './routes/teams.js';
import activitiesRouter from './routes/activities.js';
import leaderboardRouter from './routes/leaderboard.js';
import workoutsRouter from './routes/workouts.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_tracker';
// Codespaces-aware API URL support
const getApiUrl = () => {
    if (process.env.CODESPACE_NAME) {
        return `https://${process.env.CODESPACE_NAME}-${PORT}.app.github.dev`;
    }
    return `http://localhost:${PORT}`;
};
// Middleware
app.use(cors());
app.use(express.json());
// MongoDB Connection
mongoose.connect(MONGODB_URI)
    .then(() => {
    console.log('✓ Connected to MongoDB');
})
    .catch((error) => {
    console.error('✗ MongoDB connection error:', error.message);
});
// Basic Routes
app.get('/', (req, res) => {
    res.json({
        message: 'OctoFit Tracker API is running',
        apiUrl: getApiUrl()
    });
});
app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});
// API Routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);
// Start Server
app.listen(PORT, () => {
    const apiUrl = getApiUrl();
    console.log(`🚀 Server running on ${apiUrl}`);
    console.log(`📊 MongoDB connected to ${MONGODB_URI}`);
    console.log(`📡 API endpoints available at ${apiUrl}/api/`);
});
//# sourceMappingURL=index.js.map