import { useEffect, useState } from "react";
import { getDevices } from "../services/deviceService";
import { filterDevices } from "../logic/devices";
import DeviceFilters from "../components/DeviceFilters";
import { sortDevices } from "../logic/devices";
import SortableHeader from "../components/SortableHeader";

export default function DevicesPage() {
  const [status, setStatus] = useState("idle");
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState({ key: "brand", direction: "asc"});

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
  }

  if (status === "idle") return <p>Popis još nije zatražen.</p>;
  if (status === "loading") return <p>Učitavanje uređaja...</p>;
  if (status === "error") return <p role="alert">
    {error.message}</p>;
  if (devices.length === 0) return <p>Nema uređaja za prikaz.</p>;

  const visibleDevices = sortDevices(
    filterDevices(devices, {query, type}), sort);

  return (
    <>
      <DeviceFilters
        query={query}
        type={type}
        onQueryChange={setQuery}
        onTypeChange={setType}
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
          <tbody>{visibleDevices.map(device =>
            <tr key={device.id}>
              <td>{device.brand}</td>
              <td>{device.model}</td>
              <td>{device.type}</td>
              <td>{device.serialNumber}</td>
              <td>{device.client?.name}</td>
            </tr>
          )}
          </tbody>
        </table>
        )}
    </>
  );
}