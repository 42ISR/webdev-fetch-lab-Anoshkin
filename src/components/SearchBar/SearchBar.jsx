import './SearchBar.css';
import { useSearchParams, useNavigate} from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../Loader/Loader.jsx"

const API_KEY = import.meta.env.VITE_OMDB_API_KEY

function SearchBar() {
  const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const queryParam = searchParams.get('q') || ""
    const [query, setQuery] = useState(queryParam)

    const [movies, setMovies] = useState (null)
    const [error, setError] = useState (null)
    const [isLoading, setIsLoading] = useState (false) 

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate('/search' + '?q=' + encodeURIComponent(query))
    }

    useEffect(() => {

        const loadMovies = async () => {
            setError(null)
            setIsLoading(true)
            setMovies(null)
            try {
                const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`)

                const data = await response.json()

                setMovies(data.docs.slice(0, 20))
                console.log(data)
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoading(false)
            }
        }
        loadMovies()
    }, [queryParam])

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <span className="search-bar__eyebrow">Найти фильм или сериал</span>
      <div className="search-bar__row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          className="search-bar__input"
          placeholder="Например: Joker, Interstellar, Dune…"
        />
        <button type="button" className="search-bar__button">Искать</button>
      </div>
    </form>
  );
}

export default SearchBar;
