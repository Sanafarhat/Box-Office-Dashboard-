import React from "react";
import Chart from "react-apexcharts";

export default function MarketShareDonut({ movies }) {
  const grossData = movies.map((m) =>
    m.worldwideGross.includes("Billion")
      ? parseFloat(m.worldwideGross) * 1000
      : parseFloat(m.worldwideGross)
  );
  const data = {
    series: grossData,
    options: {
      chart: { type: "donut", foreColor: "#E0E0E0" },
      labels: movies.map((m) => m.title),
      colors: ["#21d4fd", "#b721ff", "#e94560", "#00e396", "#d8b5ff"],
      title: {
        text: "Movies Market Share",
        align: "center",
        style: { color: "#e94560", fontSize: "16px" }
      },
      legend: {
        position: "bottom",
        labels: { colors: "#fff" }
      },
      dataLabels: { enabled: true, style: { colors: ["#fff"] } },
      tooltip: {
        theme: "dark",
        y: { formatter: (val) => val + "M" }
      },
      plotOptions: {
        pie: {
          donut: {
            size: "70%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Total",
                formatter: function(w) {
                  return w.globals.seriesTotals.reduce((a,b)=>a+b,0) + "M";
                }
              }
            }
          }
        }
      }
    }
  };
  return (
    <div className="chart-card market-share-donut">
      <Chart options={data.options} series={data.series} type="donut" height={120} />
    </div>
  );
}
