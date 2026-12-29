<template>
  <div class="produce-group-menu">
    <ul class="menu-level-1">
      <li v-for="group of groups" :key="group.value" class="menu-level-1-item">
        <label
          class="menu-level-1-label"
          :class="{'active': group.value == groupId}"
          @click="onGroupChoose(group.value)"
        >
          <i class="fa fa-fw" :class="group.value == groupId ? 'fa-angle-down' : 'fa-angle-right'"></i>
          {{ group.label }}
        </label>
        <ul class="menu-level-2" v-show="group.value == groupId">
          <li v-for="level2Item of level2Items" :key="level2Item.status" class="menu-level-2-item">
            <label
              class="menu-level-2-label"
              :class="{'active': level2Item.status == status}"
              @click="onStatusChoose(level2Item.status)"
            >
              {{ level2Item.comment }}
              <span class="menu-level-2-tag">{{ level2Item.count }}</span>
            </label>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";
import urls from "@/common/js/requestUrls";
import ws from "@/common/js/websocket";

export default {
  name: "ProduceGroupMenu",
  props: ["groups", "overviews", "groupId", "status"],
  data() {
    return {
      level2Items: [
        {
          comment: "等待生产",
          status: "WAITING",
          count: 0
        },
        {
          comment: "生产中",
          status: "RUNNING",
          count: 0
        },
        {
          comment: "生产完成",
          status: "FINISHED",
          count: 0
        },
        {
          comment: "生产失败",
          status: "FAILED",
          count: 0
        },
        {
          comment: "已暂停",
          status: "PAUSED",
          count: 0
        },
        {
          comment: "已终止",
          status: "TERMINATED",
          count: 0
        },
        {
          comment: "所有任务",
          status: "ALL",
          count: 0
        }
      ]
    };
  },
  methods: {
    onGroupChoose(groupId) {
      this.level2Items.forEach(level2Item => (level2Item.count = 0));
      this.$emit("groupChoose", groupId);
    },
    onStatusChoose(status) {
      this.$emit("statusChoose", status);
    }
  },
  watch: {
    overviews(newVal) {
      if (newVal && newVal.length > 0) {
        this.level2Items = newVal;
      }
    }
  }
};
</script>

<style scoped>
.produce-group-menu {
  display: inline-block;
  background-color: #f8f8f8;
  border-right: 1px solid #eee;
  vertical-align: top;
  width: 250px;
  height: 100%;
  overflow: auto;
}

.menu-level-1 {
  width: 100%;
}

.menu-level-1-item {
  list-style: none;
}

.menu-level-1-item:first-of-type {
  border-top: none;
}

.menu-level-1-label {
  display: block;
  width: 100%;
  line-height: 30px;
  padding-left: 10px;
  cursor: pointer;
  font-weight: bold;
}

.menu-level-1-label .fa {
  margin-right: 5px;
}

.menu-level-2 {
  width: 100%;
}

.menu-level-2-item {
  list-style: none;
}

.menu-level-2-label {
  display: block;
  line-height: 30px;
  padding-left: 20px;
  padding-right: 10px;
  cursor: pointer;
}

.menu-level-2-label.active {
  background-color: #ddd;
}

.menu-level-2-tag {
  float: right;
  background-color: #eee;
  margin-top: 5px;
  line-height: 20px;
  padding: 0 10px;
  border-radius: 20px;
  color: #666;
}
</style>