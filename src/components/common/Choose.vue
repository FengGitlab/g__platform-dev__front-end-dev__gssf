<template>
  <div v-if="show" class="cover">
    <div class="choose">
      <button class="close-button" @click="show = false">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="title">{{ title }}</div>
      <ul class="choices-ul">
        <li
          v-for="choice of choices"
          :key="choice.value"
          @click="onChoose(choice.value)"
        >{{ choice.label }}</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "choose",
  props: ["title", "choices"],
  data() {
    return {
      promiseStatus: "",
      show: false
    };
  },
  methods: {
    choose() {
      let that = this;
      that.show = true;
      return new Promise(function(resolve, reject) {
        that.promiseStatus = { resolve, reject };
      });
    },
    onChoose(value) {
      this.show = false;
      this.promiseStatus && this.promiseStatus.resolve(value);
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 8888;
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.choose {
  position: absolute;
  left: 0;
  top: 20%;
  right: 0;
  margin: auto;
  width: 400px;
  height: 400px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  animation: fade-in-down 0.2s ease-out;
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

.choices-ul {
  height: calc(100% - 50px);
  width: 100%;
  background-color: #fff;
  overflow: auto;
}

.choices-ul li {
  list-style: none;
  width: calc(100% - 20px);
  margin: 10px;
  margin-top: 0;
  cursor: pointer;
  text-align: center;
  min-height: 40px;
  /* border-bottom: 1px solid #ddd; */
  word-break: break-all;
  padding: 10px;
  background-color: #eee;
  border-radius: 2px;
  /* background-color: #f8f8f8; */
}

.choices-ul li:first-of-type {
  /* border-top: 1px solid #ddd; */
  margin-top: 10px;
}

.choices-ul li:active {
  background: #ddd;
}
</style>