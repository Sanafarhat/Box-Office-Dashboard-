import React from 'react';
import Chart from "react-apexcharts";

export default function AudienceChart({ audienceData }) {
  const data = {
    series: audienceData,
    options: {
      chart: {
        type: "donut",
        foreColor: "#e0e0e0",
      },
      labels: ["18-25 yrs", "26-35 yrs", "36-50 yrs", "50+ yrs"],
      colors: ["#FF4560", "#008FFB", "#FEB019", "#775DD0"], // Donut slice colors
      title: {
        text: "Audience Age Distribution",
        align: "center",
        style: {
          color: "#e0e0e0",
          fontSize: "18px",
        },
      },
      legend: {
        position: "bottom",
        labels: {
          colors: "#e0e0e0",
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val) {
          return val.toFixed(1) + "%";
        },
        style: {
          colors: ["#fff"],
          fontSize: '14px',
        },
        dropShadow: {
            enabled: true,
            top: 1,
            left: 1,
            blur: 1,
            color: '#000',
            opacity: 0.45
        }
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: function(val) {
            return val + "%"
          }
        }
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              total: {
                show: true,
                showAlways: true,
                label: 'Total',
                formatter: function (w) {
                  return w.globals.series.reduce((a, b) => a + b, 0) + '%';
                }
              }
            }
          }
        }
      }
    },
  };

  return (
    <div className="chart-card">
      <Chart options={data.options} series={data.series} type="donut" height={300} />
    </div>
  );
}

