import React from "react";
import Chart from "react-apexcharts";

export default function RatingsChart({ criticRating, audienceRating, title }) {
  const [state] = React.useState({
    series: [criticRating, audienceRating],
    options: {
      chart: {
        type: "pie",
        background: "transparent",
      },
      labels: ["Critic Rating", "Audience Rating"],
      colors: ["#00bcd4", "#e94560"], // neon blue & pink
      legend: {
        position: "bottom",
        labels: {
          colors: "#e0e0e0",
        },
      },
      dataLabels: {
        style: {
          fontSize: "14px",
          colors: ["#fff"],
        },
        formatter(val, opts) {
          const name = opts.w.globals.labels[opts.seriesIndex];
          return `${name}: ${val.toFixed(1)}%`;
        },
      },
      plotOptions: {
        pie: {
          expandOnClick: true,
          donut: {
            size: "0%",
          },
        },
      },
      theme: {
        mode: "dark",
      },
    },
  });

  return (
    // UPDATED: Wrap content in chart-card div
    <div className="chart-card"> 
      <h2 style={{ color: "#e94560", textAlign: "center", marginBottom: "10px" }}>
        {title} Ratings
      </h2>
      <Chart
        options={state.options}
        series={state.series}
        type="pie"
        height={350}
      />
      <div style={{ textAlign: "center", marginTop: "10px", color: "#00bcd4" }}>
        <strong>Critic:</strong> {criticRating}/10 |{" "}
        <strong>Audience:</strong> {audienceRating}/10
      </div>
    </div>
    // END: chart-card wrapper
  );
}



