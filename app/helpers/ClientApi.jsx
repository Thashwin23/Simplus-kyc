// helpers/clientApi.js
"use client";

import axios from "axios";
import Cookies from "js-cookie";
import url from "../api/api";

const clientApi = axios.create({
  baseURL: url,
});

clientApi.interceptors.request.use(
  (config) => {
    const token = Cookies.get("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default clientApi;
