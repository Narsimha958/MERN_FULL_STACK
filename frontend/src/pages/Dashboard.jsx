import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Tooltip, Cell } from "recharts";

const Dashboard = () => {
  const userId = localStorage.getItem("userId");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/expenses/${userId}`);
        setExpenses(res.data);
      } catch (err) {
        alert("Failed to fetch expenses");
      }
    };
    fetchExpenses();
  }, [userId]);

  const data = expenses.reduce((acc, exp) => {
    const found = acc.find(item => item.name === exp.category);
    if (found) found.value += exp.amount;
    else acc.push({ name: exp.category || "Others", value: exp.amount });
    return acc;
  }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <h2>Expenses List</h2>
      <table className="expense-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(exp => (
            <tr key={exp._id}>
              <td>{exp.title}</td>
              <td>₹{exp.amount}</td>
              <td>{exp.category || "Others"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Expenses Graph</h2>
      <PieChart width={400} height={400}>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default Dashboard;
