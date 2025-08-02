import {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'

import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

import './index.css'

const TopRated = () => {
  const [movies, setMovies] = useState({results: []})
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  const handlePrev = () => page > 1 && setPage(page - 1)
  const handleNext = () => setPage(page + 1)

  const getUpdatedData = data => ({
    totalPages: data.total_pages,
    totalResults: data.total_results,

    results: data.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      ratings: movie.vote_average,
      posterPath: movie.poster_path,
    })),
  })

  const getPopularMovies = async () => {
    setIsLoading(true)
    const API_KEY = '8ca636cde66f609bffcaea5d9833d591'
    const api = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`

    try {
      const response = await fetch(api)
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      console.log('Fetched data:', data)
      const newData = getUpdatedData(data)
      setMovies(newData)
    } catch (error) {
      console.error('Fetch failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getPopularMovies()
  }, [page])

  const renderLoadingView = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" height={50} width={50} />
    </div>
  )

  return (
    <div className="container">
      <h1>Top Rated</h1>

      {isLoading ? (
        renderLoadingView()
      ) : (
        <>
          <ul className="grid-section">
            {movies.results.map(m => {
              console.log(m)
              return <MovieCard key={m.id} movie={m} />
            })}
          </ul>
          <Pagination page={page} onPrev={handlePrev} onNext={handleNext} />
        </>
      )}
    </div>
  )
}

export default TopRated
