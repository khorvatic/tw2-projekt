const BASE_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  constructor(message, status, fields = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

async function request(path, options ={}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch (error) {
    throw new ApiError("Poslužitelj trenutačno nije dostupan.", 0);
  }

  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.message ?? "Došlo je do neočekivane pogreške.";
    throw new ApiError(message, response.status, body?.fields);
  }

  return body;
}

export const http = {
  get: (path) => request(path),
};