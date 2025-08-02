import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import './index.css'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const API_KEY = '8ca636cde66f609bffcaea5d9833d591'

  const getUpdatedMovieData = movieData => ({
    title: movieData.title,
    ratings: movieData.vote_average,
    runtime: movieData.runtime,
    genres: movieData.genres.map(g => g.name),
    releaseDate: movieData.release_date,
    overview: movieData.overview,
    posterPath: movieData.poster_path,
  })

  const getUpdatedCastData = castData =>
    castData.cast.map(member => ({
      id: member.cast_id,
      profilePath: member.profile_path,
      originalName: member.name,
      character: member.character,
    }))

  const fetchMovieDetails = async () => {
    setIsLoading(true)
    try {
      const movieDetailsApi = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      const movieRes = await fetch(movieDetailsApi)
      const movieData = await movieRes.json()
      const newMovieData = getUpdatedMovieData(movieData)

      const movieCastApi = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
      const castRes = await fetch(movieCastApi)
      const castData = await castRes.json()
      const newCastData = getUpdatedCastData(castData)

      setMovie(newMovieData)
      setCast(newCastData)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMovieDetails()
  }, [id])

  const renderLoadingView = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" height={50} width={50} />
    </div>
  )

  const renderMovieDetailsView = () => {
    const {title, ratings, runtime, genres, releaseDate, overview, posterPath} =
      movie

    return (
      <div className="movie-details-cast-container">
        <div className="movie-details-header">
          <img
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={title}
            className="movie-poster"
          />
          <div className="movie-info">
            <h1>{title}</h1>
            <p>
              <strong>⭐ Rating:</strong> {ratings}
            </p>
            <p>
              <strong>Duration:</strong> {runtime} min
            </p>
            <p>
              <strong>Genres:</strong> {genres.join(', ')}
            </p>
            <p>
              <strong>Release Date:</strong> {releaseDate}
            </p>
            <p className="overview">
              <strong>Overview:</strong> {overview}
            </p>
          </div>
        </div>

        <div className="cast-container">
          <h2>Cast</h2>
          <div className="cast-grid">
            {cast.map(member => (
              <div key={member.id} className="cast-card">
                <img
                  src={
                    member.profilePath
                      ? `https://image.tmdb.org/t/p/w185${member.profilePath}`
                      : 'https://via.placeholder.com/150x225?text=No+Image'
                  }
                  alt={member.originalName}
                  className="profile-poster"
                />
                <div className="cast-info">
                  <p className="cast-name">{member.originalName}</p>
                  <p className="cast-character">as {member.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return isLoading ? renderLoadingView() : renderMovieDetailsView()
}

export default MovieDetails
