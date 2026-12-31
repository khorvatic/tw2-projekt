export default function DeviceFilters({ query, type, 
  onQueryChange, onTypeChange }){
    return (
      <div>
        <label htmlFor="device-search">Pretraga </label>
        <input id="device-search"
          type="search"
          value={query}
          onChange={(event) =>
            onQueryChange(event.target.value)} 
        />

        <label htmlFor="vrsta-filter">Vrsta </label>
        <select name="Vrsta" id="vrsta-filter"
          value={type}
          onChange={(event) =>
            onTypeChange(event.target.value)}>
          <option value="">Sve vrste</option>
          <option value="laptop">Laptop</option>
          <option value="phone">Phone</option>
          <option value="tablet">Tablet</option>
          <option value="desktop">Desktop</option>
          <option value="console">Console</option>
        </select>
      </div>
    )
}