import { useState, useCallback } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const request = useCallback(async (method, url, data = null, options = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api[method](url, data, options);
      if (options.successMsg) toast.success(options.successMsg);
      return res.data;
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      setError(msg);
      if (!options.silent) toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const get    = (url, cfg)  => request("get",    url, null, cfg);
  const post   = (url, d, c) => request("post",   url, d, c);
  const put    = (url, d, c) => request("put",    url, d, c);
  const del    = (url, cfg)  => request("delete", url, null, cfg);

  return { loading, error, get, post, put, del };
};
