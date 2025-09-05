import express from 'express';
import connectdb from './config/connectDB.js';
import { config } from 'dotenv';
import expenseRoutes from "./routes/expense.route.js"
import cors from "cors"

const app = express();
const PORT = process.env.PORT || 5000;

config();

app.use(cors())
// Middleware to parse JSON
app.use(express.json());

app.use('/api/expenses', expenseRoutes)
// Start the server
connectdb();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});