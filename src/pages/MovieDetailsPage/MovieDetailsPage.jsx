import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import MovieDetails from "../../components/MovieDetails/MovieDetails"
import Loader from "../../components/Loader/Loader"
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage"
import "./MovieDetailsPage.css"

const API_KEY = import.meta.env.VITE_OMDB_API_KEY

function MovieDetailsPage() {
    const { imdbID } = useParams()
    const [movie, setMovie] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let ignore = false

        async function loadMovie() {
            setError(null)
            setIsLoading(true)

            try {
                const response = await fetch(
                    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`
                )
                const data = await response.json()
                if (ignore) return

                if (data.Response === "False") {
                    setMovie(null)
                    setError(data.Error)
                } else {
                    setMovie(data)
                }
            } catch {
                if (!ignore) setError("Не удалось связаться с сервером")
            } finally {
                if (!ignore) setIsLoading(false)
            }
        }

        loadMovie()

        // если id сменился или страница закрылась — старый ответ игнорируем
        return () => {
            ignore = true
        }
    }, [imdbID])

    return (
        <main className="movie-details-page">
            <div className="container">
                {isLoading ? (
                    <Loader label="Загружаем информацию о фильме…" />
                ) : error ? (
                    <ErrorMessage message={error} />
                ) : (
                    <MovieDetails movie={movie} />
                )}
            </div>
        </main>
    )
}

export default MovieDetailsPage
