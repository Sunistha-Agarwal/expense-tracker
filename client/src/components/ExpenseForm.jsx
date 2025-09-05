import React, { useState } from "react";

const ExpenseForm = ({ onAdd }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    onAdd({ description, amount: Number(amount) });
    setDescription("");
    setAmount("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-md mx-auto my-8 p-8 border border-gray-200 rounded-lg bg-gray-50 shadow"
    >
      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
        className="p-3 border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required
        className="p-3 border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="p-3 bg-blue-600 text-white rounded font-bold text-base hover:bg-blue-700 transition-colors"
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;