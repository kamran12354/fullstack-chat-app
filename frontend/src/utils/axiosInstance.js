import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3000/api", // اگر backend مختلف پورٹ پر ہے تو تبدیل کرو
  withCredentials: true,
});

export default axiosInstance;


