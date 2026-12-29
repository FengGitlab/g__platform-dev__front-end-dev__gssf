<template>
  <div class="table-button-group">
    <button
      v-for="(button, index) of displayButtons"
      :key="index"
      :title="button.title"
      @click="onButtonClick(button.name)"
      :class="[{'error': task.hasErrLog && button.name == 'subTask'}, {'ready': isReady && button.name == 'ready'}]"
    >
      <i class="fa fa-fw" :class="button.icon"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "TableButtonGroup",
  props: ["task"],
  data() {
    return {
      buttons: [
        {
          icon: "fa-info-circle",
          title: "详情",
          name: "detail",
          statuses: [
            "WAITING",
            "RUNNING",
            "FINISHED",
            "FAILED",
            "PAUSED",
            "TERMINATED"
          ]
        },
        {
          icon: "fa-sitemap",
          title: "子任务",
          name: "subTask",
          statuses: [
            "WAITING",
            "RUNNING",
            "FINISHED",
            "FAILED",
            "PAUSED",
            "TERMINATED"
          ]
        },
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
          statuses: [
            "WAITING",
            "RUNNING",
            "FINISHED",
            "FAILED",
            "PAUSED",
            "TERMINATED"
          ]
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
      let status = this.task.taskStatus;
      let display = [];
      buttons.forEach(button => {
        if (button.statuses.indexOf(status) >= 0) {
          display.push(button);
        }
      });
      return display;
    },
    isReady() {
      let readyTimeStr = this.task.readyTime;
      let readyTime = readyTimeStr.parse("yyyy-MM-dd HH:mm:ss");
      return readyTime.getTime() < new Date().getTime();
    }
  }
};
</script>

<style scoped>
.table-button-group {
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

.error .fa {
  color: #f00;
}

.ready .fa {
  color: #6a6;
}

button:active {
  background-color: #ddd;
}

button .fa {
  line-height: 30px;
}
</style>