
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

  return(
  <>
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
    <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Expense Tracker</h2>
    <ExpenseForm onAdd={handleAddExpense} />
    <ExpenseList expenses={expenses} />
  </div>
  </>
  );
}

export default App;