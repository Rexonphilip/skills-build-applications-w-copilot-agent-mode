import mongoose from 'mongoose';
import Team from '../models/team.js';
import User from '../models/user.js';
import Activity from '../models/activity.js';
import Leaderboard from '../models/leaderboard.js';
import Workout from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            Team.deleteMany({}),
            User.deleteMany({}),
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const teams = await Team.insertMany([
            {
                name: 'Harbor Hustlers',
                city: 'Seattle',
                motto: 'Steady miles, strong minds',
                totalPoints: 1820,
            },
            {
                name: 'Desert Dashers',
                city: 'Phoenix',
                motto: 'Heat-proof discipline',
                totalPoints: 1695,
            },
            {
                name: 'Metro Movers',
                city: 'Chicago',
                motto: 'Train hard, recover smart',
                totalPoints: 1540,
            },
        ]);
        const [teamHarbor, teamDesert, teamMetro] = teams;
        if (!teamHarbor || !teamDesert || !teamMetro) {
            throw new Error('Expected 3 seeded teams but received fewer.');
        }
        const users = await User.insertMany([
            {
                fullName: 'Nina Patel',
                email: 'nina.patel@octofit.test',
                age: 29,
                fitnessLevel: 'advanced',
                team: teamHarbor._id,
                weeklyGoalMinutes: 300,
                points: 640,
            },
            {
                fullName: 'Marco Reyes',
                email: 'marco.reyes@octofit.test',
                age: 34,
                fitnessLevel: 'intermediate',
                team: teamDesert._id,
                weeklyGoalMinutes: 240,
                points: 590,
            },
            {
                fullName: 'Olivia Chen',
                email: 'olivia.chen@octofit.test',
                age: 26,
                fitnessLevel: 'advanced',
                team: teamHarbor._id,
                weeklyGoalMinutes: 280,
                points: 565,
            },
            {
                fullName: 'David Brooks',
                email: 'david.brooks@octofit.test',
                age: 41,
                fitnessLevel: 'beginner',
                team: teamMetro._id,
                weeklyGoalMinutes: 180,
                points: 435,
            },
            {
                fullName: 'Sofia Martinez',
                email: 'sofia.martinez@octofit.test',
                age: 31,
                fitnessLevel: 'intermediate',
                team: teamDesert._id,
                weeklyGoalMinutes: 220,
                points: 525,
            },
        ]);
        const [userNina, userMarco, userOlivia, userDavid, userSofia] = users;
        if (!userNina || !userMarco || !userOlivia || !userDavid || !userSofia) {
            throw new Error('Expected 5 seeded users but received fewer.');
        }
        await Activity.insertMany([
            {
                user: userNina._id,
                team: teamHarbor._id,
                activityType: 'run',
                durationMinutes: 52,
                distanceKm: 10.4,
                caloriesBurned: 690,
                performedAt: new Date('2026-08-11T06:20:00Z'),
                notes: 'Tempo intervals by the waterfront',
            },
            {
                user: userMarco._id,
                team: teamDesert._id,
                activityType: 'cycle',
                durationMinutes: 65,
                distanceKm: 24.7,
                caloriesBurned: 780,
                performedAt: new Date('2026-08-12T05:40:00Z'),
                notes: 'Pre-work hill repeats',
            },
            {
                user: userOlivia._id,
                team: teamHarbor._id,
                activityType: 'strength',
                durationMinutes: 45,
                caloriesBurned: 420,
                performedAt: new Date('2026-08-12T18:10:00Z'),
                notes: 'Lower-body compound session',
            },
            {
                user: userDavid._id,
                team: teamMetro._id,
                activityType: 'walk',
                durationMinutes: 38,
                distanceKm: 3.5,
                caloriesBurned: 210,
                performedAt: new Date('2026-08-13T07:05:00Z'),
                notes: 'Brisk walk with weighted vest',
            },
            {
                user: userSofia._id,
                team: teamDesert._id,
                activityType: 'hiit',
                durationMinutes: 32,
                caloriesBurned: 360,
                performedAt: new Date('2026-08-13T17:30:00Z'),
                notes: '30-20-10 sprint circuit',
            },
        ]);
        await Workout.insertMany([
            {
                title: 'Starter Full-Body Circuit',
                difficulty: 'beginner',
                durationMinutes: 30,
                targetAreas: ['legs', 'core', 'shoulders'],
                equipment: ['exercise mat', 'light dumbbells'],
                description: 'Three rounds of squats, push presses, and plank shoulder taps.',
            },
            {
                title: 'Threshold Run Builder',
                difficulty: 'intermediate',
                durationMinutes: 50,
                targetAreas: ['cardio', 'hamstrings', 'calves'],
                equipment: ['running shoes', 'heart-rate watch'],
                description: 'Warm-up, 4 x 6-minute threshold efforts, and cooldown jog.',
            },
            {
                title: 'Power Endurance Ladder',
                difficulty: 'advanced',
                durationMinutes: 60,
                targetAreas: ['glutes', 'back', 'core'],
                equipment: ['barbell', 'kettlebell', 'pull-up bar'],
                description: 'Progressive strength ladder mixed with high-output row intervals.',
            },
        ]);
        const sortedUsers = [...users].sort((a, b) => b.points - a.points);
        const leaderboardEntries = sortedUsers.map((user, index) => ({
            user: user._id,
            team: user.team,
            points: user.points,
            rank: index + 1,
            periodLabel: '2026-W33',
        }));
        await Leaderboard.insertMany(leaderboardEntries);
        console.log('Inserted test data into teams, users, activities, leaderboard, and workouts collections.');
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
//# sourceMappingURL=seed.js.map