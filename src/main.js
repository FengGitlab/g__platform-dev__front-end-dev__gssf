import Vue from "vue";
import App from "./App.vue";
import router from "./router";

import "./common/js/prompt";
import "./common/js/confirm";
import "./common/js/choose";
import "./common/js/toast";
import "./common/js/util";
import "./common/js/axios";
import "font-awesome/css/font-awesome.min.css";
import "./common/css/common.css";

Vue.config.productionTip = false;

export default new Vue({
  router,
  render: h => h(App)
}).$mount("#app");