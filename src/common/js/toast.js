import Vue from "vue";
import that from "@/main";
import Toast from "@/components/common/Toast.vue";

const ToastConstrunctor = Vue.extend(Toast);
const toast = new ToastConstrunctor().$mount();

let toastInitialized = false;

Vue.prototype.$toast = function (text, type, duration) {
  if (that.isBlank(text)) {
    return;
  }
  if (that.isBlank(type) ) {
    type = "info";
  }
  if (that.isBlank(duration)) {
    duration = 4000;
  }
  
  Object.assign(toast, {
    text: text,
    type: type,
    duration: duration
  });

  if (!toastInitialized) {
    document.body.appendChild(toast.$el);
    toastInitialized = true;
  }

  toast.toast();
}