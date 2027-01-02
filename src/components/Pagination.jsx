export default function Pagination({ page, pageCount, perPage,
  onPageChange, onPerPageChange }){
    return (
      <div>
        <button type="button" disabled={page === 1}
        aria-label="Prethodna stranica"
        onClick={() => onPageChange(page - 1)}>◄</button>
        <span> Stranica {page} od {pageCount} </span>
        <button type="button" disabled={page === pageCount}
        aria-label="Sljedeća stranica"
        onClick={() => onPageChange(page + 1)}>►</button>

        <label htmlFor="per-page"> Prikaži </label>
        <select name="Prikazi" id="per-page"
        value={perPage}
        onChange={event => 
          onPerPageChange(Number(event.target.value))}>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
      </div>
    );
}