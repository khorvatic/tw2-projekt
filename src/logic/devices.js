export const filterDevices = (devices, { query, type }) => {
  const term = query.trim().toLowerCase();

  return devices.filter((device) => {
    const text = [device.brand, device.model, device.serialNumber,
      device.client?.name].join(" ").toLowerCase();

      const matchesQuery = text.includes(term);
      const matchesType = type === "" || type === device.type;

      return matchesQuery && matchesType;
  })
}

const getSortValue = (device, key) =>
  key === "client" ? device.client?.name ?? "" : device[key];

export const sortDevices = (devices, { key, direction }) => {
  const factor = direction === "asc" ? 1 : -1;
  const compare = (a, b) =>
    factor * getSortValue(a, key)
            .localeCompare(getSortValue(b, key), "hr");

  return devices.toSorted(compare);
};