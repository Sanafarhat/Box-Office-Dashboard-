import React from "react";
import Chart from "react-apexcharts";

export default function RevenueChart({ revenueData }) {
  const averageRevenue =
    revenueData.reduce((a, b) => a + b, 0) / revenueData.length;

  const rating = averageRevenue > 50 ? 5 : averageRevenue > 30 ? 4 : 3;

  const data = {
    series: [
      {
        name: "Weekly Revenue ($M)",
        data: revenueData,
      },
    ],
    options: {
      chart: {
        type: "area",
        toolbar: { show: false },
        foreColor: "#e0e0e0",
        background: "transparent",
      },
      stroke: {
        curve: "smooth",
        colors: ["#00bcd4"],
        width: 3,
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.5,
          opacityTo: 0.05,
          stops: [0, 100],
          colorStops: [
            {
              offset: 0,
              color: "#00bcd4",
              opacity: 0.4,
            },
            {
              offset: 100,
              color: "#111827",
              opacity: 0,
            },
          ],
        },
      },
      grid: {
        borderColor: "#333",
        strokeDashArray: 4,
      },
      xaxis: {
        categories: [
          "Week 1",
          "Week 2",
          "Week 3",
          "Week 4",
          "Week 5",
          "Week 6",
          "Week 7",
        ],
        labels: {
          style: {
            colors: "#e0e0e0",
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: "#e0e0e0",
          },
          formatter: (val) => `$${val}M`,
        },
      },
      title: {
        text: "Revenue Growth Over Weeks",
        align: "center",
        style: {
          color: "#00E396",
          fontSize: "18px",
          fontWeight: 600,
        },
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: (val) => `$${val}M`,
        },
      },
      dataLabels: {
        enabled: false,
      },
    },
  };

  return (
    <div className="chart-card">
      <h3 className="chart-title">Revenue Overview</h3>
      <Chart options={data.options} series={data.series} type="area" height={300} />

      <div className="chart-footer">
        <p className="average-revenue">
          Average Weekly Revenue: ${averageRevenue.toFixed(1)}M
        </p>

        <div className="rating-stars">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`star ${i < rating ? "filled" : ""}`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
