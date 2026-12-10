import "./SearchBar.css"

function SearchBar({ value, onChange, onSubmit }) {
    const handleSubmit = (event) => {
        event.preventDefault()
        onSubmit()
    }

    return (
        <form onSubmit={handleSubmit} className="search-bar">
            <span className="search-bar__eyebrow">Найти фильм или сериал</span>
            <div className="search-bar__row">
                <input
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    type="text"
                    className="search-bar__input"
                    placeholder="Например: Joker, Interstellar, Dune…"
                />
                <button type="submit" className="search-bar__button">
                    Искать
                </button>
            </div>
        </form>
    )
}

export default SearchBar
