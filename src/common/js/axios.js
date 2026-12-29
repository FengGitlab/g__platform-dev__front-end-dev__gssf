import axios from "axios";
import that from "@/main";

axios.defaults.timeout = 20000;

axios.interceptors.request.use(
  config => {
    // const token = store.state.token;        
    // token && (config.headers.Authorization = token);
    return config;
  },
  error => {
    that.$toast("网络异常，请稍后尝试刷新以重新获取数据", "error");
    return Promise.error(error);
  });

axios.interceptors.response.use(
  response => {
    if (response && response.status == 200 && response.data.code == 200) {
      return Promise.resolve(response);
    } else if (response && response.status == 200 && response.data.code != 200) {
      that.$toast(response.data.data, "error");
    }
    return Promise.reject(response);
  },
  error => {
    that.$toast("网络异常，请稍后尝试刷新以重新获取数据", "error");
    return Promise.reject(error);
  });