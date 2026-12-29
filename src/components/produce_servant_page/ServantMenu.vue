<template>
  <div class="servant-menu">
    <ul class="servant-ul">
      <li
        v-for="servant of servants"
        :key="servant.id"
        @click="onServantClick(servant)"
        :title="servant.comment  ==  servant.ip ? servant.comment : servant.comment + ' (' + servant.ip + ')'"
      >
        <div class="servant-comment" :class="{'offline': servant.servantStatus == 'OFFLINE'}">
          <i class="fa fa-fw" :class="servant.servantStatus == 'ONLINE' ? 'fa-server': 'fa-bed'"></i>
          {{ servant.comment }}
        </div>
        <div class="servant-perfomance">
          <span
            v-show="servant.servantStatus == 'ONLINE'"
          >{{ Math.round(servant.cpuUsage * 100) / 100 }}</span>
          <span
            v-show="servant.servantStatus == 'ONLINE'"
          >{{ Math.round(servant.memUsage * 100) / 100 }}</span>
          <span v-show="servant.servantStatus == 'ONLINE'">{{ Math.round(servant.ioRead) }}</span>
          <span v-show="servant.servantStatus == 'ONLINE'">{{ Math.round(servant.ioWrite) }}</span>
        </div>
        <div class="servant-color">
          <i
            v-show="displayIds.indexOf(servant.id) >= 0"
            class="fa fa-fw fa-circle"
            :style="{color: servant.color}"
          ></i>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "ServantMenu",
  props: ["servants", "colors"],
  data() {
    return {
      displayIds: []
    };
  },
  methods: {
    onServantClick(servant) {
      if (this.displayIds.indexOf(servant.id) >= 0) {
        this.displayIds.splice(this.displayIds.indexOf(servant.id), 1);
      } else {
        this.displayIds.push(servant.id);
      }
      this.$emit("click", this.displayIds);
    }
  }
};
</script>

<style scoped>
.servant-menu {
  display: inline-block;
  vertical-align: top;
  width: 507px;
  height: 100%;
  background: #f8f8f8;
  border-right: 1px solid #eee;
}

.servant-ul {
  height: 100%;
  overflow-y: scroll;
}

li {
  list-style: none;
  width: 100%;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
}

.servant-comment {
  vertical-align: middle;
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  width: 210px;
  line-height: 30px;
  padding: 0 10px;
  margin-right: 5px;
}

.servant-comment.offline,
.servant-comment.offline * {
  color: #aaa;
}

.servant-perfomance {
  vertical-align: middle;
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  width: 235px;
  margin-right: 5px;
}

.servant-perfomance span {
  display: inline-block;
  width: 55px;
  margin-right: 5px;
  line-height: 20px;
  border-radius: 20px;
  padding: 0 5px;
  background-color: #eee;
  color: #666;
  text-align: center;
}

.servant-perfomance span:last-of-type {
  margin-right: 0;
}

.servant-color {
  vertical-align: middle;
  width: 25px;
  display: inline-block;
  line-height: 30px;
  overflow: hidden;
  white-space: nowrap;
  text-align: center;
}
</style>