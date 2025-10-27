import React from 'react';
import Chart from "react-apexcharts";

export default function ComparisonChart({ movies }) {
  const categories = movies.map((movie) => movie.title);

  // Helper to convert string gross/budget to number in Millions
  const convertToMillions = (value) => {
    if (typeof value !== 'string') return 0;
    value = value.replace(/,/g, ''); // Remove commas
    if (value.includes("Billion")) {
      return parseFloat(value.replace(" Billion", "")) * 1000;
    } else if (value.includes("Million")) {
      return parseFloat(value.replace(" Million", ""));
    }
    return parseFloat(value);
  };

  const worldwideGrossData = {
    name: "Worldwide Gross ($M)",
    data: movies.map((movie) => convertToMillions(movie.worldwideGross)),
  };

  const budgetData = {
    name: "Budget ($M)",
    data: movies.map((movie) => convertToMillions(movie.budget)),
  };

  const data = {
    series: [worldwideGrossData, budgetData],
    options: {
      chart: {
        type: "bar",
        height: 350,
        foreColor: "#e0e0e0",
        toolbar: { show: false },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "70%",
          endingShape: "rounded",
          borderRadius: 6,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: categories,
        labels: {
          style: {
            colors: "#e0e0e0",
          },
        },
      },
      yaxis: {
        title: {
          text: "$ (Millions)",
          style: {
            color: "#e0e0e0",
          },
        },
        labels: {
          style: {
            colors: ["#e0e0e0"],
          },
          formatter: function (val) {
            return "$" + val + "M";
          }
        },
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (val) {
            return "$ " + val + " M";
          },
        },
        theme: "dark",
      },
      colors: ["#FFC107", "#03A9F4"], // Bar colors
      title: {
        text: "Movie Financial Comparison",
        align: "center",
        style: {
          color: "#e0e0e0",
          fontSize: "18px",
        },
      },
      grid: {
        borderColor: "#555",
        strokeDashArray: 4,
      },
      legend: {
        labels: {
          colors: "#e0e0e0",
        },
        markers: {
          fillColors: ["#FFC107", "#03A9F4"]
        }
      },
    },
  };

  return (
    <div className="chart-card comparison-chart">
      <Chart options={data.options} series={data.series} type="bar" height={350} />
    </div>
  );
}


