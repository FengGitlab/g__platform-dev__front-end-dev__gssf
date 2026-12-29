<template>
  <div class="date-picker" @mouseenter="focus=true" @mouseleave="focus=false">
    <Vue2DatePicker v-model="currentVal" :editable="false" @change="onInput" />
    <i
      class="fa fa-fw"
      :class="focus && !isBlank(currentVal) ? 'fa-close' : 'fa-calendar'"
      @click="focus && !isBlank(currentVal) && onClear()"
    ></i>
  </div>
</template>

<script>
import Vue2DatePicker from "vue2-datepicker";

export default {
  name: "DatePicker",
  components: {
    Vue2DatePicker
  },
  props: ["value"],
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
    }
  }
};
</script>

<style scoped>
.date-picker {
  width: 100%;
  display: inline-block;
}

.fa {
  position: absolute;
  line-height: 30px;
  top: 0;
  right: 5px;
}

.fa-close {
  cursor: pointer;
}
</style>