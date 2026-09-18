import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import SearchBar from '../../components/SearchBar/SearchBar';
import MovieList from '../../components/MovieList/MovieList';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate()
  const   [query, setQuery] = useState ("")
  const handleSubmit = (e) => {
      e.preventDefault()
      navigate('search' + '?q=' + encodeURIComponent(query))
    }
  return (
    <main className="home-page">
      <div className="container home-page__inner">
        <SearchBar />

        <section className="home-page__section">
          <h2 className="home-page__section-title">Результат поиска</h2>
          <MovieList />
        </section>
      </div>
    </main>
  );
}

export default HomePage;
