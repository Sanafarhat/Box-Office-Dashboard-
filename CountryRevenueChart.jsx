import React from 'react';
import Chart from "react-apexcharts";

export default function CountryRevenueChart({ countryRevenue }) {
  const data = {
    series: [
      {
        data: countryRevenue,
      },
    ],
    options: {
      chart: {
        type: "bar",
        toolbar: { show: false },
        foreColor: "#e0e0e0",
      },
      xaxis: {
        categories: ["USA", "UK", "China", "India", "Germany"],
        labels: {
          style: {
            colors: "#e0e0e0",
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: ["#e0e0e0"],
          },
          formatter: function (val) {
            return "$" + val + "M";
          }
        },
      },
      grid: {
        borderColor: "#555",
        strokeDashArray: 4,
      },
      title: {
        text: "Revenue by Country ($M)",
        align: "center",
        style: {
          color: "#e0e0e0",
          fontSize: "18px",
        },
      },
      colors: ["#00E396"], // Bar color
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "60%",
          endingShape: "rounded",
          borderRadius: 5,
        },
      },
      dataLabels: {
        enabled: false,
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: function (val) {
            return "$" + val + "M";
          },
        },
      },
    },
  };

  return (
    <div className="chart-card">
      <Chart options={data.options} series={data.series} type="bar" height={400} />
    </div>
  );
}

