import Vue from "vue";
import Router from "vue-router";
import ProduceTaskPage from "./views/ProduceTaskPage.vue";

Vue.use(Router)

export default new Router({
  // mode: "history",
  base: process.env.BASE_URL,
  routes: [{
      path: "/",
      name: "ProduceTaskPage",
      component: ProduceTaskPage
    },
    {
      path: "/servant",
      name: "ProduceServantPage",
      component: () => import("./views/ProduceServantPage.vue")
    }
  ]
})