<template>
  <div v-if="show" class="cover">
    <div class="prompt">
      <button class="close-button" @click="show = false">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="title">{{ title }}</div>
      <InputGroup class="input" v-model="value" />
      <button class="confirm-button" @click="onConfirmClick">提交</button>
    </div>
  </div>
</template>

<script>
import InputGroup from "@/components/common/InputGroup.vue";

export default {
  name: "prompt",
  components: {
    InputGroup
  },
  props: ["title", "defaultValue"],
  data() {
    return {
      value: "",
      promiseStatus: "",
      show: false
    };
  },
  methods: {
    confirm() {
      let that = this;
      that.show = true;
      that.value = this.defaultValue;
      return new Promise(function(resolve, reject) {
        that.promiseStatus = { resolve, reject };
      });
    },
    onConfirmClick() {
      this.show = false;
      this.promiseStatus && this.promiseStatus.resolve(this.value);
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

.prompt {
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

.input {
  width: calc(100% - 20px);
  margin: 10px;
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

.confirm-button {
  float: right;
  text-align: center;
  background-color: #28f;
  color: #fff;
  border: none;
  /* height: 40px; */
  /* width: 100%; */
  border-radius: 2px;
  margin: 0 10px 10px 0;
  line-height: 30px;
  padding: 0 10px;
  outline: none;
  cursor: pointer;
}

.confirm-button:active {
  background-color: #06d;
}
</style>