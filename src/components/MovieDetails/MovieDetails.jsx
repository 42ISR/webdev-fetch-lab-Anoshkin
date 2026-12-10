import { Link } from "react-router-dom"
import LikeButton from "../LikeButton/LikeButton"
import RatingBadge from "../RatingBadge/RatingBadge"
import "./MovieDetails.css"

// OMDb возвращает "N/A" для отсутствующих полей
const hasValue = (value) => Boolean(value) && value !== "N/A"

function MovieDetails({ movie }) {
    const {
        Title, Year, Rated, Runtime, Genre, Plot, Poster, Ratings = [],
        Director, Writer, Actors, Released, Language, Country, Awards, BoxOffice,
    } = movie

    const meta = [Year, Rated, Runtime].filter(hasValue).join(" · ")

    const facts = [
        { label: "Режиссёр", value: Director },
        { label: "Сценарий", value: Writer },
        { label: "В ролях", value: Actors },
        { label: "Дата выхода", value: Released },
        { label: "Язык", value: Language },
        { label: "Страна", value: Country },
        { label: "Награды", value: Awards },
        { label: "Сборы", value: BoxOffice },
    ].filter((fact) => hasValue(fact.value))

    return (
        <article className="movie-details">
            <Link to="/" className="movie-details__back">
                ← Ко всем фильмам
            </Link>

            <div className="movie-details__layout">
                <div className="movie-details__poster-col">
                    {hasValue(Poster) ? (
                        <img className="movie-details__poster" src={Poster} alt={Title} />
                    ) : (
                        <div className="movie-details__poster movie-details__poster--placeholder">
                            Постер отсутствует
                        </div>
                    )}
                </div>

                <div className="movie-details__main">
                    <div className="movie-details__heading">
                        <div>
                            <h1 className="movie-details__title">{Title}</h1>
                            <p className="movie-details__meta">{meta}</p>
                        </div>
                        <LikeButton />
                    </div>

                    {hasValue(Genre) && <p className="movie-details__genre">{Genre}</p>}
                    {hasValue(Plot) && <p className="movie-details__plot">{Plot}</p>}

                    <div className="movie-details__ratings">
                        {Ratings.map((rating) => (
                            <RatingBadge
                                key={rating.Source}
                                source={rating.Source}
                                value={rating.Value}
                            />
                        ))}
                    </div>

                    <dl className="movie-details__facts">
                        {facts.map((fact) => (
                            <div key={fact.label} className="movie-details__fact">
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </article>
    )
}

export default MovieDetails
