<template>
  <div class="queuer-button-group">
    <button
      v-for="(button, index) of displayButtons"
      :key="index"
      :title="button.title"
      :class="{'error': button.name == 'log' && (!isBlank(queuer.errResult) || !isBlank(queuer.errResultPath))  }"
      @click="onButtonClick(button.name)"
    >
      <i class="fa fa-fw" :class="button.icon"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "QueuerButtonGroup",
  props: ["queuer"],
  data() {
    return {
      buttons: [
        {
          icon: "fa-list-alt",
          title: "日志",
          name: "log",
          when() {
            return true;
          }
        },
        {
          icon: "fa-file-code-o",
          title: "文件",
          name: "file",
          when(queuer) {
            return queuer.queuerType == "COMMANDER";
          }
        }
      ]
    };
  },
  methods: {
    onButtonClick(name) {
      this.$emit("click", name);
    }
  },
  computed: {
    displayButtons() {
      // 计算要显示的按钮
      let buttons = this.buttons;
      let queuer = this.queuer;
      let display = [];
      buttons.forEach(button => {
        if (button.when(queuer)) {
          display.push(button);
        }
      });
      return display;
    }
  }
};
</script>

<style scoped>
.queuer-button-group {
  display: inline-block;
}

button {
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
}

button:active {
  background-color: #ddd;
}

button .fa {
  line-height: 30px;
}

button.error .fa{
  color: #f00;
}
</style>