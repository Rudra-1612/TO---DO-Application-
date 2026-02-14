import axios from "axios";
export const api = axios.create({ baseURL: "http://localhost:5000/api" });
export const setToken = (t) =>
  (api.defaults.headers.common["Authorization"] = `Bearer ${t}`);
