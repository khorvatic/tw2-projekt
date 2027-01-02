import { useEffect, useState } from "react";
import { getDevices } from "../services/deviceService";
import { filterDevices, sortDevices } from "../logic/devices";
import DeviceFilters from "../components/DeviceFilters";
import SortableHeader from "../components/SortableHeader";
import Pagination from "../components/Pagination";
import { paginate, getPageCount } from "../logic/pagination";
import { Link } from "react-router";

export default function DevicesPage() {
  const [status, setStatus] = useState("idle");
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState({ key: "brand", direction: "asc"});
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    let ignore = false;

    async function loadDevices() {
      setStatus("loading");

      try{
        const data = await getDevices({ _embed: "client" });
        if (ignore) return;
        setDevices(data);
        setStatus("success");
      } catch (err) {
        if (ignore) return;
        setError(err);
        setStatus("error");
      }
    }

    loadDevices();

    return () => {
      ignore = true;
    };
  }, []);

  const handleSort = (key) => {
    if (key === sort.key){
      const nextDirection = sort.direction === "asc" ? "desc" : "asc";
      setSort({ key, direction: nextDirection});
    } else {
      setSort({ key, direction: "asc"});
    }
  };
  const handleQueryChange = (query) => {
    setQuery(query);
    setPage(1);
  };
  const handleTypeChange = (type) => {
    setType(type);
    setPage(1);
  };
  const handlePerPageChange = (perPage) => {
    setPerPage(perPage);
    setPage(1);
  };

  if (status === "idle") return <p>Popis još nije zatražen.</p>;
  if (status === "loading") return <p>Učitavanje uređaja...</p>;
  if (status === "error") return <p role="alert">
    {error.message}</p>;
  if (devices.length === 0) return <p>Nema uređaja za prikaz.</p>;

  const visibleDevices = sortDevices(
    filterDevices(devices, {query, type}), sort);
  const pageCount = getPageCount(visibleDevices.length, perPage);
  const currentPage = Math.min(page, pageCount);
  const pageDevices = paginate(visibleDevices, currentPage, perPage);

  return (
    <>
      <h1>Uređaji</h1>
      <DeviceFilters
        query={query}
        type={type}
        onQueryChange={handleQueryChange}
        onTypeChange={handleTypeChange}
      />
      {visibleDevices.length === 0 ? (
        <p>Nijedan uređaj ne odgovara pretrazi.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <SortableHeader label="Proizvođač" sortKey="brand"
              sort={sort} onSort={handleSort} />
              <SortableHeader label="Model" sortKey="model"
              sort={sort} onSort={handleSort} />
              <SortableHeader label="Vrsta" sortKey="type"
              sort={sort} onSort={handleSort} />
              <SortableHeader label="Serijski broj" sortKey="serialNumber"
              sort={sort} onSort={handleSort} />
              <SortableHeader label="Klijent" sortKey="client"
              sort={sort} onSort={handleSort} />
            </tr>
          </thead>
          <tbody>{pageDevices.map(device =>
            <tr key={device.id}>
              <td>{device.brand}</td>
              <td><Link to={`/devices/${device.id}`}>{device.model}</Link></td>
              <td>{device.type}</td>
              <td>{device.serialNumber}</td>
              <td>{device.client?.name}</td>
            </tr>
          )}
          </tbody>
        </table>

        )}
        <Pagination
          page={currentPage}
          pageCount={pageCount}
          perPage={perPage}
          onPageChange={setPage}
          onPerPageChange={handlePerPageChange}
          />
    </>
  );
}