import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddExpense = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return alert("Please fill title and amount");

    try {
      await axios.post("http://localhost:5000/expenses", { userId, title, amount, category });
      alert("Expense added successfully!");
      setTitle(""); setAmount(""); setCategory("");
      navigate("/dashboard"); // redirect to dashboard after adding
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add expense");
    }
  };

  return (
    <div className="container">
      <h1>Add Expense</h1>
      <form onSubmit={handleAddExpense} className="form-container">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={e => setCategory(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default AddExpense;
