import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import './index.css'

const Navbar = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (search) {
      navigate(`/search/${search}`)
      setSearch('')
    }
  }

  return (
    <nav className="navbar">
      <h1 className="title">movieDB</h1>

      <div className="link-search-section">
        <button
          type="button"
          className="nav-link"
          onClick={() => navigate('/')}
        >
          Popular
        </button>
        <button
          type="button"
          className="nav-link"
          onClick={() => navigate('/top-rated')}
        >
          Top Rated
        </button>
        <button
          type="button"
          className="nav-link"
          onClick={() => navigate('/upcoming')}
        >
          Upcoming
        </button>

        <input
          type="search"
          className="search-inp"
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button type="button" className="srch-btn" onClick={handleSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default Navbar
