import Vue from "vue"
import that from "@/main";
import Prompt from "@/components/common/Prompt.vue";

const PromptConstrunctor = Vue.extend(Prompt);
const prompt = new PromptConstrunctor().$mount();

let promptInitialized = false;

Vue.prototype.$prompt = function (title, defaultValue) {
  Object.assign(prompt, {
    title: that.isBlank(title) ? "请输入" : title,
    defaultValue: defaultValue
  });

  if (!promptInitialized) {
    document.body.appendChild(prompt.$el);
    promptInitialized = true;
  }

  return prompt.confirm();
};