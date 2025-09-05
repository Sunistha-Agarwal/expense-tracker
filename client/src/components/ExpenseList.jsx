import React from "react";

const ExpenseList = ({ expenses }) => {
    console.log(expenses)
    return (
      <ul className="bg-white rounded-lg shadow-md p-4 space-y-2">
      {expenses.length > 0 ? (
        expenses.map(exp => (
        <li
          key={exp._id}
          className="flex justify-between items-center border-b last:border-b-0 py-2"
        >
          <span className="text-gray-700 font-medium">{exp.description}</span>
          <span className="text-green-600 font-semibold">₹{exp.amount}</span>
        </li>
        ))
      ) : (
        <p className="text-gray-500 text-center">Add your expenses</p>
      )}
      </ul>
    );
} 

export default ExpenseList;