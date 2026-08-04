import axios from "axios";

// Axios ka instance create ho rha h base URL ke sath
const BACKEND_URL = axios.create({
  baseURL: "http://localhost:4001/api/v1/note", // Ek baar check kar lena video me yahi URL h na
});

// Sahi tareeka export karne ka:
export default BACKEND_URL;