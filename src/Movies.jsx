import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";


const Movies = () => {

    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)
        getMovies()
    }, [])

    const getMovies = async () => {
        const url = "https://fooapi.com/api/movies";
        let response = await fetch(url);
        response = await response.json();
        console.log(response.data)
        setMovies(response.data)
        setLoading(false)
    }



    return (
        <div>
            <h1>The Greatest Movies Of All Times</h1>
            {
                !loading ? <div className="moviesContainer">
                    {
                        movies && movies.map((movie) => (
                            <MovieCard movie={movie} />

                        ))
                    }
                </div> : <h1>Loading...</h1>
            }

        </div>
    )
}

export default Movies