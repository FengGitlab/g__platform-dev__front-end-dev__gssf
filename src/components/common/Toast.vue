<template>
  <div v-if="show" class="cover">
    <div class="toast" :class="type">{{ text }}</div>
  </div>
</template>

<script>
export default {
  name: "Toast",
  props: ["text", "type", "duration"],
  data() {
    return {
      show: false,
      currentTimeout: ""
    };
  },
  methods: {
    toast() {
      let that = this;
      if (that.currentTimeout) {
        window.clearTimeout(that.currentTimeout);
      }
      that.show = true;
      that.currentTimeout = window.setTimeout(p => {
        that.show = false;
        that.currentTimeout = "";
      }, that.duration);
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 10%;
  width: 0;
  height: 0;
  margin: 0 auto;
  text-align: center;
  overflow: visible;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
}

.toast {
  padding: 10px 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  background-color: #f8f8f8;
  animation: fade-in-down 0.2s ease-out;
  text-align: center;
  display: inline-block;
  white-space: nowrap;
}

.toast.error {
  background-color: #faa;
  color: #600;
}

.toast.warn {
  background-color: #fda;
  color: #640;
}
</style>