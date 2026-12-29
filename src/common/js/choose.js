import Vue from "vue"
import that from "@/main";
import Choose from "@/components/common/Choose.vue";

const ChooseConstrunctor = Vue.extend(Choose);
const choose = new ChooseConstrunctor().$mount();

let chooseInitialized = false;

Vue.prototype.$choose = function (title, choices) {
  Object.assign(choose, {
    title: that.isBlank(title) ? "请选择" : title,
    choices: choices
  });

  if (!chooseInitialized) {
    document.body.appendChild(choose.$el);
    chooseInitialized = true;
  }

  return choose.choose();
};