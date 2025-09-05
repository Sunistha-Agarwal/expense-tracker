import express from 'express';
import { addExpense,getExpenses } from '../controllers/expense.controller.js';

const router = express.Router();

router.get('/', getExpenses);
router.post('/', addExpense);

export default router;