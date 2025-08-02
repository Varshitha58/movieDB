import {useNavigate} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const {id, title, posterPath, ratings} = movie
  const imageUrl = `https://image.tmdb.org/t/p/w500${posterPath}`
  const navigate = useNavigate()

  const handleView = () => {
    navigate(`movie/${id}`)
  }

  return (
    <li className="movie-card">
      <img src={imageUrl} alt={title} className="movie-img" />
      <h3 className="movie-title">{title}</h3>
      <p className="movie-ratings">⭐ {ratings}</p>
      <button type="button" className="details-button" onClick={handleView}>
        View Details
      </button>
    </li>
  )
}

export default MovieCard
