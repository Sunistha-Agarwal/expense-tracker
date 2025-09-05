import React from "react";

const ExpenseList = ({ expenses }) => {
    console.log(expenses)
    return(
  <ul>
    {

    expenses.length>0? (expenses.map(exp => (
      <li key={exp._id}>
        {exp.description}: ₹{exp.amount}
      </li>
    ))):(<p>Add your expenses</p>)}
  </ul>
);
} 

export default ExpenseList;