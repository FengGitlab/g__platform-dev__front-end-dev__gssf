<template>
  <div class="process-menu">
    <div class="sub-task-title">{{ title }}</div>
    <ul class="menu-ul">
      <li v-for="(process, index) of processes" :key="process.commanderId">
        <label @click="onGroupClick(process.commanderId)" :class="{'active': (!commanderId && index == 0) || commanderId == process.commanderId}">
          {{ process.processName }}
          <span
            class="process-tag"
            :class="{'current': process.isCurrent}"
          >
            <p v-show="process.errLogAmount > 0" class="err-log-amount">{{ process.errLogAmount }}</p>
            {{ process.errLogAmount > 0 ? "/" : "" }}{{ process.finishedQueuerAmount }}/{{ process.processQueuerAmount }}
          </span>
        </label>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "ProcessMenu",
  props: ["processes", "commanderId", "title"],
  methods: {
    onGroupClick(commanderId) {
      this.$emit("click", commanderId);
    }
  }
};
</script>

<style scoped>
.process-menu {
  display: inline-block;
  background-color: #f8f8f8;
  border-right: 1px solid #eee;
  vertical-align: top;
  width: 350px;
  height: 100%;
}

.sub-task-title {
  width: 100%;
  line-height: 50px;
  text-align: center;
  padding: 0 10px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.menu-ul {
  height: calc(100% - 50px);
  overflow: auto;
}

li {
  list-style: none;
  width: 100%;
  line-height: 30px;
}

li label {
  display: block;
  width: 100%;
  line-height: 30px;
  padding: 0 10px;
  cursor: pointer;
}

li label.active {
  background: #ddd;
}

.process-tag {
  float: right;
  background-color: #eee;
  margin-top: 4px;
  line-height: 20px;
  padding: 0 5px;
  border-radius: 20px;
  color: #666;
}

.process-tag.current {
  border: 1px solid #6a6;
}

.err-log-amount {
  display: inline-block;
  margin: 0;
  color: #f00;
}
</style>