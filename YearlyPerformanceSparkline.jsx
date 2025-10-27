import React from "react";
import Chart from "react-apexcharts";

export default function YearlyPerformanceSparkline({ movies }) {
  const years = movies.map((m) => m.year);
  const gross = movies.map((m) =>
    m.worldwideGross.includes("Billion")
      ? parseFloat(m.worldwideGross) * 1000
      : parseFloat(m.worldwideGross)
  );
  const budget = movies.map((m) =>
    m.budget.includes("Million")
      ? parseFloat(m.budget)
      : m.budget.includes("Billion")
      ? parseFloat(m.budget) * 1000
      : parseFloat(m.budget)
  );

  const data = {
    series: [
      { name: "Gross", data: gross },
      { name: "Budget", data: budget },
    ],
    options: {
      chart: {
        type: "line",
        height: 120,
        sparkline: { enabled: true },
        animations: { enabled: true, speed: 800 }
      },
      colors: ["#21d4fd", "#b721ff"],
      stroke: { width: 4, curve: 'smooth' },
      markers: { size: 5, colors: ["#fff"], strokeColors: "#21d4fd", hover: { size: 8 } },
      xaxis: { categories: years },
      tooltip: { theme: "dark" }
    },
  };

  return (
    <div className="chart-card sparkline">
      <h3>Yearly Performance (Gross vs Budget)</h3>
      <Chart options={data.options} series={data.series} type="line" height={110} />
    </div>
  );
}
