<template>
  <div v-if="show" class="cover">
    <div class="confirm">
      <div class="title">{{ title }}</div>
      <button class="yes-button" @click="onConfirmClick(true)">确定</button>
      <button class="no-button" @click="onConfirmClick(false)">否定</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "confirm",
  props: ["title"],
  data() {
    return {
      promiseStatus: "",
      show: false
    };
  },
  methods: {
    confirm() {
      let that = this;
      that.show = true;
      that.value = "";
      return new Promise(function(resolve, reject) {
        that.promiseStatus = { resolve, reject };
      });
    },
    onConfirmClick(value) {
      this.show = false;
      this.promiseStatus && this.promiseStatus.resolve(value);
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  z-index: 200;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 8888;
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.confirm {
  position: absolute;
  left: 0;
  top: 20%;
  right: 0;
  margin: auto;
  width: 400px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  animation: fade-in-down 0.2s ease-out;
  width: 400px;
  background-color: #fff;
}

.title {
  width: 100%;
  text-align: center;
  line-height: 50px;
  padding: 0 50px;
  overflow: hidden;
  text-overflow: ellipsis;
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

.yes-button {
 float: right;
  text-align: center;
  background-color: #4a4;
  color: #fff;
  border: none;
  border-radius: 2px;
  margin: 0 10px 10px 0;
  line-height: 30px;
  padding: 0 10px;
  outline: none;
  cursor: pointer;
}

.yes-button:active {
  background-color: #282;
}

.no-button {
  float: right;
  text-align: center;
  background-color: #e66;
  color: #fff;
  border: none;
  border-radius: 2px;
  margin: 0 10px 10px 0;
  line-height: 30px;
  padding: 0 10px;
  outline: none;
  cursor: pointer;
}

.no-button:active {
  background-color: #c44;
}
</style>