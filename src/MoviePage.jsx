import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

const MoviePage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        fetchMovie()
    }, [id]);

    const fetchMovie = async () => {
        const url = `https://fooapi.com/api/movies/${id}`;
        let response = await fetch(url);
        response = await response.json();
        setMovie(response.data)
        setLoading(false)
    }

    console.log(movie)

    return (
        <>
            {
                !loading ? < div className="moviePage" >
                    <div className="head">
                        <h1>{movie.title} ({movie.year})</h1>
                        <img src={movie.poster} alt="The Godfather" />
                    </div>

                    <div className="minDetails">
                        <h2>IMDB : {movie.imdbRating}</h2>
                        <h2>Released : {movie.released}</h2>
                        <h2>Language : {movie.language}</h2>
                        <h2>Country : {movie.country}</h2>
                        <h2>Rated {movie.rated}</h2>
                        <h2>Genre : {movie.genre}</h2>
                    </div>
                    <div className="recDetails">
                        <h2>BoxOffice : {movie.boxOffice}</h2>
                        <h2>Awards : {movie.awards}</h2>
                    </div>
                    <div className="majDetails">
                        <h2>Director : {movie.director}</h2>
                        <h2>Writers : {movie.writer}</h2>
                        <h2>Actors : {movie.actors}</h2>
                    </div>
                    <div className="plot">
                        <p>{movie.plot}</p>
                    </div>
                </div >
                    : <h1>Loading..</h1>
            }
        </>
    )
}

export default MoviePage