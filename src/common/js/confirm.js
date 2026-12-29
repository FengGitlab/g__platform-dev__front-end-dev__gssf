import Vue from "vue"
import that from "@/main";
import Confirm from "@/components/common/Confirm.vue";

const ConfirmConstrunctor = Vue.extend(Confirm);
const confirm = new ConfirmConstrunctor().$mount();

let confirmInitialized = false;

Vue.prototype.$confirm = function (title) {
  Object.assign(confirm, {
    title: that.isBlank(title) ? "请确认" : title
  });

  if (!confirmInitialized) {
    document.body.appendChild(confirm.$el);
    confirmInitialized = true;
  }

  return confirm.confirm();
};