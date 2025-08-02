import {useParams, useNavigate} from 'react-router-dom'
import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import './index.css'

const API_KEY = '8ca636cde66f609bffcaea5d9833d591'

const SearchPage = () => {
  const {query} = useParams()
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchSearchResults = async () => {
    setIsLoading(true)
    try {
      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=en-US`
      const res = await fetch(url)
      const data = await res.json()

      const formattedMovies = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        rating: movie.vote_average,
        posterPath: movie.poster_path,
      }))

      setMovies(formattedMovies)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSearchResults()
  }, [query])

  if (isLoading) {
    return (
      <div className="loader-container">
        <Loader type="TailSpin" color="#01b4e4" height={60} width={60} />
      </div>
    )
  }

  if (movies.length === 0) {
    return <p className="no-results">No movies found for "{query}".</p>
  }

  return (
    <div className="container">
      <h2 className="search-heading">Search Results for: "{query}"</h2>
      <ul className="grid-section">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </ul>
    </div>
  )
}

export default SearchPage
