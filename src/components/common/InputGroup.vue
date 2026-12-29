<template>
  <div class="input-group" @mouseenter="focus=true" @mouseleave="focus=false">
    <input v-model="currentVal" :placeholder="placeholder" @input="onInput" />
    <i v-show="focus && !isBlank(currentVal)" class="fa fa-fw fa-close" @click="onClear"></i>
  </div>
</template>

<script>
export default {
  name: "InputGroup",
  props: ["placeholder", "value"],
  data() {
    return {
      focus: false,
      currentVal: this.value
    };
  },
  methods: {
    onInput() {
      this.$emit("input", this.currentVal);
    },
    onClear() {
      this.currentVal = "";
      this.onInput();
      this.$emit("clear");
    }
  }
};
</script>

<style scoped>
.input-group {
  display: inline-block;
  position: relative;
}

input {
  border: none;
  background-color: #eee;
  line-height: 30px;
  height: 30px;
  border-radius: 2px;
  padding: 0 30px 0 10px;
  width: 100%;
  color: #000;
  outline: none;
}

.fa {
  position: absolute;
  top: 0;
  right: 5px;
  line-height: 30px;
  cursor: pointer;
}
</style>