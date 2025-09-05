
import './App.css'
import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { fetchExpenses, addExpense } from "./services/expenseService";

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses().then(setExpenses);
  }, []);

  const handleAddExpense = async (expense) => {
    const newExpense = await addExpense(expense);
    setExpenses([newExpense, ...expenses]);
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Expense Tracker</h2>
      <ExpenseForm onAdd={handleAddExpense} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;