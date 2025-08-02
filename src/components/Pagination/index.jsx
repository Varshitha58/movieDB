import './index.css'

const Pagination = ({page, onNext, onPrev}) => (
  <div className="pagination">
    <button type="button" className="page-btn" onClick={onPrev}>
      -
    </button>
    <p className="page-no">{page}</p>
    <button type="button" className="page-btn" onClick={onNext}>
      +
    </button>
  </div>
)

export default Pagination
