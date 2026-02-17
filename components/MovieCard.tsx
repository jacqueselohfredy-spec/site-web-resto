
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <div 
      onClick={() => onClick(movie)}
      className="relative flex-none w-48 h-72 md:w-60 md:h-80 group cursor-pointer overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-violet-200/50 hover:z-10 bg-white border border-violet-50"
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title} 
        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-20"
      />
      <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-white via-white/80 to-transparent">
        <h3 className="text-lg font-bold text-violet-950 line-clamp-1">{movie.title}</h3>
        <p className="text-xs text-violet-700 mt-1 line-clamp-3 leading-relaxed">{movie.description}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-violet-600 font-bold text-sm">★ {movie.rating}</span>
          <span className="text-violet-400 text-xs">{movie.releaseDate}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
