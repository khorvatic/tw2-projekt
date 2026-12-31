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