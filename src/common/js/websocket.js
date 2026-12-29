import that from "@/main";

export default {
  connect(url, params) {
    if (params) {
      url += "?";
      for (let [key, val] of Object.entries(params)) {
        url += `&${key}=${val}`;
      }
    }

    let obj = {
      ws: new WebSocket(url),
      isNormalClose: false,
      onopen(func) {
        this.ws.onopen = func;
        return this;
      },
      onerror(func) {
        this.ws.onerror = func;
        return this;
      },
      onclose(func) {
        this.ws.onclose = func;
        return this;
      },
      onmessage(func) {
        this.ws.onmessage = func;
        return this;
      },
      close() {
        this.isNormalClose = true;
        this.ws.close();
        return this;
      }
    }

    obj.ws.onerror = function () {
      if (!obj.isNormalClose) {
        that.$toast("网络异常，请稍后尝试刷新以重新获取数据", "error");
      }
    }

    return obj;
  }
}