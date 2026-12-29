<template>
  <div v-if="!isBlank(show)" class="cover">
    <div class="log-viewer">
      <button class="close-button" @click="show = ''">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="log-switch">
        <button
          class="log-switch-button"
          @click="show = 'std'"
          :class="{'active': show == 'std'}"
        >标准输出</button>
        <button
          class="log-switch-button"
          @click="show = 'err'"
          :class="{'active': show == 'err'}"
        >异常输出</button>
      </div>
      <div class="log-content">{{ log }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LogViewer",
  data() {
    return {
      std: "",
      err: "",
      show: ""
    };
  },
  methods: {
    display(std, err) {
      this.show = "std";
      this.std = std;
      this.err = err;
    }
  },
  computed: {
    log() {
      switch (this.show) {
        case "std":
          return this.std;
        case "err":
          return this.err;
        default:
          return "";
      }
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  z-index: 220;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.log-viewer {
  position: absolute;
  left: 20px;
  top: 20px;
  bottom: 20px;
  right: 20px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  animation: fade-in-down 0.2s ease-out;
  background-color: #fff;
}

.close-button {
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
  position: absolute;
  right: 10px;
  top: 10px;
}

.close-button:active {
  background-color: #ddd;
}

.close-button .fa {
  line-height: 30px;
}

.log-switch {
  width: 100%;
  text-align: center;
  line-height: 50px;
}

.log-switch-button {
  text-align: center;
  background-color: #eee;
  border: none;
  border-radius: 2px 0 0 2px;
  height: 30px;
  line-height: 30px;
  padding: 0 10px;
  outline: none;
  cursor: pointer;
}

.log-switch-button:last-of-type {
  border-radius: 0 2px 2px 0;
}

.log-switch-button.active {
  background-color: #ddd;
}

.log-content {
  width: 100%;
  height: calc(100% - 50px);
  background-color: #f8f8f8;
  overflow: auto;
  width: 100%;
  white-space: pre;
  word-break: keep-all;
  padding: 10px;
  font-family: "Consolas", "Monaco", "Noto mono";
}
</style>