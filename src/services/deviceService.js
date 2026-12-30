import { http } from "./http";

export const getDevices = (params = {}) => {
  const query = new URLSearchParams(params);
  return http.get(`/devices?${query}`);
};

export const getDevice = (id) => {
  return http.get(`/devices/${id}`);
};