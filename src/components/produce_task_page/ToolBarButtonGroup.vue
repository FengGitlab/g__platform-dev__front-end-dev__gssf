<template>
  <div class="tool-bar-button-group">
    <button
      v-for="(button, index) of displayButtons"
      :key="index"
      :title="button.title"
      @click="onButtonClick(button.name)"
    >
      <i class="fa fa-fw" :class="button.icon"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "ToolBarButtonGroup",
  props: ["status"],
  data() {
    return {
      buttons: [
        {
          icon: "fa-send-o",
          title: "就绪",
          name: "ready",
          statuses: ["WAITING"]
        },
        {
          icon: "fa-sort-amount-desc",
          title: "优先级",
          name: "advance",
          statuses: [
            "WAITING",
            "RUNNING",
            "PAUSED",
          ]
        },
        {
          icon: "fa-pause-circle-o",
          title: "暂停",
          name: "pause",
          statuses: ["RUNNING"]
        },
        {
          icon: "fa-play-circle-o",
          title: "继续",
          name: "resume",
          statuses: ["PAUSED"]
        },
        {
          icon: "fa-stop-circle-o",
          title: "终止",
          name: "terminate",
          statuses: ["WAITING", "RUNNING", "PAUSED"]
        },
        {
          icon: "fa-reply",
          title: "跳转",
          name: "redo",
          statuses: ["WAITING", "RUNNING", "FINISHED", "FAILED", "PAUSED", "TERMINATED"]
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
      let status = this.status;
      let display = [];
      buttons.forEach(button => {
        if (button.statuses.indexOf(status) >= 0) {
          display.push(button);
        }
      });
      return display;
    }
  }
};
</script>

<style scoped>
.tool-bar-button-group {
  display: inline-block;
  border-radius: 2px;
  overflow: hidden;
}

button {
  text-align: center;
  background-color: #eee;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  border: none;
}

button:active {
  background-color: #ddd;
}

button .fa {
  line-height: 30px;
}
</style>