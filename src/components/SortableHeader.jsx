export default function SortableHeader({ label, sortKey, 
  sort, onSort}) {
    const isActive = sort.key === sortKey;
    const ariaSort = sort.direction === "asc" ? "ascending" : 
    "descending";
    const arrow = sort.direction === "asc" ? "▲" : "▼";

    return (
      <th aria-sort={isActive ? ariaSort : undefined}>
        <button type="button" onClick={() => onSort(sortKey)}>
          {label} {isActive && <span aria-hidden="true">{arrow}
            </span>}
        </button>
      </th>
    );
  }