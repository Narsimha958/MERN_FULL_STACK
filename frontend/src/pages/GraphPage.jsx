import React from 'react';
import { Pie } from 'react-chartjs-2';
import '../index.css';

const GraphPage = () => {
  const data = {
    labels: ['Food', 'Transport', 'Shopping', 'Bills', 'Others'],
    datasets: [
      {
        data: [300, 150, 100, 200, 50],
        backgroundColor: ['#4a90e2', '#50e3c2', '#f5a623', '#d0021b', '#9013fe'],
        hoverBackgroundColor: ['#357ab8', '#3bc9a5', '#f39c12', '#c0392b', '#7d0fcc'],
      },
    ],
  };

  return (
    <div className="container">
      <h1>Expense Graph</h1>
      <div className="chart-container">
        <Pie data={data} />
      </div>
    </div>
  );
};

export default GraphPage;
