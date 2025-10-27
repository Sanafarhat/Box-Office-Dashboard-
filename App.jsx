import "./App.css";
import MovieOverview from "./MovieOverview";
import RevenueChart from "./RevenueChart";
import CountryRevenueChart from "./CountryRevenueChart";
import ComparisonChart from "./ComparisonChart";
import AudienceChart from "./AudienceChart";
import RatingsChart from "./RatingsChart";
import { useState } from "react";

function App() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      genre: "Sci-Fi, Action",
      language: "English",
      releaseDate: "July 16, 2010",
      worldwideGross: "836.8 Million",
      budget: "160 Million",
      topMarkets: "USA, UK, China",
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrkAKA7S-70sLTEAzJNlhWqJlFqnadqmJqcQ&s",
      revenueData: [50, 80, 70, 60, 45, 30, 20],
      countryRevenue: [320, 150, 100, 80, 60],
      audienceData: [45, 30, 15, 10],
      criticRating: 8.7,
      audienceRating: 9.2,

    },
    {
      id: 2,
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi, Drama",
      language: "English",
      releaseDate: "November 5, 2014",
      worldwideGross: "677.5 Million",
      budget: "165 Million",
      topMarkets: "USA, China, UK",
      poster: "https://images.justwatch.com/poster/449990/s718/interstellar.jpg",
      revenueData: [40, 70, 65, 55, 40, 25, 15],
      countryRevenue: [280, 120, 90, 70, 50],
      audienceData: [40, 35, 20, 5],
      criticRating: 8.7,
      audienceRating: 9.2,

    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      genre: "Action, Crime, Drama",
      language: "English",
      releaseDate: "July 18, 2008",
      worldwideGross: "1.006 Billion",
      budget: "185 Million",
      topMarkets: "USA, UK, Australia",
      poster: "https://images.moviesanywhere.com/bd47f9b7d090170d79b3085804075d41/c6140695-a35f-46e2-adb7-45ed829fc0c0.jpg",
      revenueData: [60, 90, 80, 70, 50, 35, 25],
      countryRevenue: [400, 180, 120, 90, 70],
      audienceData: [50, 30, 10, 10],
      criticRating: 8.7,
      audienceRating: 9.2,

    },
    {
      id: 4,
      title: "Dune",
      year: 2021,
      genre: "Sci-Fi, Adventure",
      language: "English",
      releaseDate: "October 22, 2021",
      worldwideGross: "402 Million",
      budget: "165 Million",
      topMarkets: "USA, France, Germany",
      poster: "https://m.media-amazon.com/images/M/MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@._V1_.jpg",
      revenueData: [35, 60, 55, 45, 30, 20, 10],
      countryRevenue: [180, 90, 70, 50, 40],
      audienceData: [55, 25, 10, 10],
      criticRating: 8.7,
      audienceRating: 9.2,
    },
    {
      id: 5,
      title: "Oppenheimer",
      year: 2023,
      genre: "Biographical, Drama",
      language: "English",
      releaseDate: "July 21, 2023",
      worldwideGross: "953 Million",
      budget: "100 Million",
      topMarkets: "USA, UK, India",
      poster: "https://www.peacocktv.com/dam/growth/assets/Campaign/P1/oppenheimer/oppenheimer-vertical-key-art.jpg?downsize=1200:*&image-quality=7&output-format=webp&output-quality=70",
      revenueData: [70, 100, 90, 75, 60, 40, 30],
      countryRevenue: [350, 160, 110, 85, 50],
      audienceData: [30, 40, 20, 10],
      criticRating: 8.7,
      audienceRating: 9.2,
    },
  ];

 const [selectedMovieId, setSelectedMovieId] = useState(movies[0].id);
  const selectedMovie = movies.find((movie) => movie.id === selectedMovieId);

  return (
    <div className="dashboard">
      <h1>🎬 Box Office Dashboard</h1>
      <div className="main-content-container">
        <div className="movie-selector">
          
 <div className="movie-selector">
          <label htmlFor="movie-select">Select Movie:</label>
          <select
            id="movie-select"
            value={selectedMovieId}
            onChange={(e) => setSelectedMovieId(parseInt(e.target.value))}
          >
            {movies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title} ({movie.year})
              </option>
            ))}
          </select>
        </div>
        </div>
        {selectedMovie && (
          <div className="overview-section">
            <div className="movie-overview-card">
              <MovieOverview movie={selectedMovie} />
            </div>
            {/* OLD: <div className="ratings-card"> 
              NEW: Move AudienceChart here, using the ratings-card class for styling.
            */}
            <div className="ratings-card"> 
              <AudienceChart audienceData={selectedMovie.audienceData} />
            </div>
          </div>
        )}

        <div className="charts-grid">
          <div className="chart-box chart1">
            {selectedMovie && <RevenueChart revenueData={selectedMovie.revenueData} />}
          </div>
          <div className="chart-box chart2">
            {selectedMovie && <CountryRevenueChart countryRevenue={selectedMovie.countryRevenue} />}
          </div>
          <div className="chart-box chart3">
            {/* OLD: <div className="chart-box chart3">
              NEW: Move RatingsChart here, replacing AudienceChart.
            */}
            <RatingsChart
              criticRating={selectedMovie.criticRating}
              audienceRating={selectedMovie.audienceRating}
              title={selectedMovie.title}
            />
          </div>
          <div className="chart-box chart4">
            <ComparisonChart movies={movies} />
          </div>
        </div>
      </div> 
    </div>
  );
}

export default App;




