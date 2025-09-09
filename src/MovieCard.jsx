import { useNavigate } from "react-router-dom";
const MovieCard = ({ movie }) => {
    const navigate = useNavigate()
    return (
        <>
        <div className="moviesCard" onClick={()=>navigate(`/movies/${movie.id}`)}>
            <div className="text-area">
            <h1>{movie.id}. {movie.title} ({movie.year})</h1>
            <h2>Genre : {movie.genre}</h2>
            <h2>Language : {movie.language}</h2>
            <h2>Country : {movie.country}</h2>
            <h2>IMDB : {movie.imdbRating}</h2>
            <h2>Director : {movie.director}</h2>
            <h2>Actors : {movie.actors}</h2>
            <h2>Writers : {movie.writer}</h2>
            <h2>BoxOffice : {movie.boxOffice}</h2>
            </div>
            <div className="image-area">
              <img src={movie.poster} alt={movie.title} />
            </div>
            </div>
        </>
    )
}

export default MovieCard