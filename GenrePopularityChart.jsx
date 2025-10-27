import React from "react";
import Chart from "react-apexcharts";

export default function GenrePopularityChart({ movies }) {
  // Get genre counts
  const genreCounts = {};
  movies.forEach((m) =>
    m.genre.split(", ").forEach((g) => {
      genreCounts[g] = (genreCounts[g] || 0) + 1;
    })
  );
  const genres = Object.keys(genreCounts);
  const counts = Object.values(genreCounts);

  const data = {
    series: [{ data: counts }],
    options: {
      chart: { type: "bar", foreColor: "#E0E0E0" },
      xaxis: { categories: genres },
      colors: ["#771be2"],
      plotOptions: { bar: { borderRadius: 10, columnWidth: "50%" } },
      grid: { borderColor: "#333", strokeDashArray: 5 },
      title: {
        text: "Genre Popularity",
        align: "center",
        style: { color: "#21d4fd", fontSize: "16px" },
      },
      tooltip: { theme: "dark" }
    }
  };

  return (
    <div className="chart-card genre-bar">
      <Chart options={data.options} series={data.series} type="bar" height={120} />
    </div>
  );
}
