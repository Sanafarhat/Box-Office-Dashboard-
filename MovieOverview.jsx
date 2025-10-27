import React from 'react';
import AudiencePieChart from './RatingsChart';

export default function MovieOverview({ movie }) {
  if (!movie) {
    return <div className="overview">No movie selected.</div>;
  }

  return (
    <>
    <div className="o-parent">
    <div className="overview">
      <div className="p-parent">
      <img src={movie.poster} alt={`${movie.title} Poster`} className="poster" />
      <div className="details">
        <h2>
          {movie.title} ({movie.year})
        </h2>
        <p>
          <strong>Genre:</strong> {movie.genre}
        </p>
        <p>
          <strong>Language:</strong> {movie.language}
        </p>
        <p>
          <strong>Release Date:</strong> {movie.releaseDate}
        </p>
        <p>
          <strong>Worldwide Gross:</strong> ${movie.worldwideGross}
        </p>
        <p>
          <strong>Budget:</strong> ${movie.budget}
        </p>
        <p>
          <strong>Top Markets:</strong> {movie.topMarkets}
        </p>
      </div>
    </div>
    </div>
    </div>
    </>
  );
}

  
