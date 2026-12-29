<template>
  <div class="produce-task-table">
    <div class="thead" :style="{'padding-right': isMobile() ? 0 : '17px'}">
      <div class="tr">
        <div class="td" style="flex: 1">
          <button class="table-multi-check-button" @click="onCheckAllClick">
            <i
              class="fa fa-fw"
              :class="checkedIds.length > 0 && checkedIds.length == pageData.length ? 'fa-check-square-o' : 'fa-square-o'"
            ></i>
          </button>
        </div>
        <div
          class="td"
          v-for="(col, index) of tableCols"
          :key="index"
          :style="{flex: (col.width)}"
          :class="{'sortable': col.sortable}"
          :title="col.sortable ? '排序': ''"
          @click="col.sortable && onSortClick(col.field)"
        >
          {{ col.label }}
          <i
            v-if="col.sortable"
            class="fa fa-fw"
            :class="col.field == sortField && !isBlank(sortType)? 'fa-sort-' + sortType : 'fa-sort'"
          ></i>
        </div>
        <div class="td" style="flex: 5">操作</div>
      </div>
    </div>
    <div class="tbody">
      <div
        class="tr"
        v-for="(task, index) of pageData"
        :key="task.id"
        :class="[{'gray-row': index % 2 == 0}, {'selected': selectedId == task.id}]"
        :title="task.name"
        @click="selectedId = task.id"
      >
        <div class="td" style="flex: 1">
          <button class="table-multi-check-button" @click="onCheckClick(task.id)">
            <i
              class="fa fa-fw"
              :class="checkedIds.indexOf(task.id) >= 0 ? 'fa-check-square-o' : 'fa-square-o'"
            ></i>
          </button>
        </div>
        <div
          class="td"
          v-for="(col, index) of tableCols"
          :key="index"
          :style="{flex: (col.width)}"
        >{{ isBlank(col.value(task)) ? "-" : col.value(task) }}</div>
        <div class="td" style="flex: 5">
          <TableButtonGroup
            class="table-button-group"
            :task="task"
            @click="onButtonGroupClick($event, task)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TableButtonGroup from "@/components/produce_task_page/TableButtonGroup.vue";
import urls from "@/common/js/requestUrls";
import ws from "@/common/js/websocket";

export default {
  name: "ProduceTaskTable",
  components: {
    TableButtonGroup
  },
  props: ["pageData", "checkedIds"],
  data() {
    return {
      tableCols: [
        {
          label: "标识",
          width: 5,
          sortable: true,
          field: "name",
          value(task) {
            return task.name;
          }
        },
        {
          label: "状态",
          width: 3,
          sortable: true,
          field: "taskStatus",
          value(task) {
            return task.formattedTaskStatus;
          }
        },
        {
          label: "进度",
          width: 5,
          sortable: true,
          field: "produceCommander.id",
          value(task) {
            return task.produceCommander ?  task.produceCommander.name : "";
          }
        },
        {
          label: "优先级",
          width: 3,
          sortable: true,
          field: "priority",
          value(task) {
            return task.priority;
          }
        },
        {
          label: "开始时间",
          width: 5,
          sortable: true,
          field: "startTime",
          value(task) {
            return task.startTime;
          }
        },
        {
          label: "结束时间",
          width: 5,
          sortable: true,
          field: "endTime",
          value(task) {
            return task.endTime;
          }
        },
        {
          label: "耗时",
          width: 2,
          value(task) {
            return task.formattedTimeConsuming;
          }
        }
      ],
      infoWs: "",
      sortField: "",
      sortType: "",
      selectedId: ""
    };
  },
  methods: {
    onButtonGroupClick(name, task) {
      // 当按钮组被按下，继续往上传递
      this.$emit("buttonClick", name, task);
    },
    onCheckClick(taskId) {
      let checkedIds = this.checkedIds;
      checkedIds.indexOf(taskId) >= 0
        ? checkedIds.splice(checkedIds.indexOf(taskId), 1)
        : checkedIds.push(taskId);
      this.$emit("check", checkedIds);
    },
    onCheckAllClick() {
      let pageData = this.pageData;
      let checkedIds = this.checkedIds;
      if (pageData.length == checkedIds.length) {
        checkedIds = [];
      } else {
        pageData.forEach(element => {
          let id = element.id;
          if (checkedIds.indexOf(id) < 0) {
            checkedIds.push(id);
          }
        });
      }
      this.$emit("check", checkedIds);
    },
    onSortClick(field) {
      this.sortType = this.calcSortType(field, this.sortType);
      if (this.sortType) {
        this.sortField = field;
      } else {
        this.sortField = "";
      }
      this.$emit("sort", this.sortField, this.sortType);
    },
    calcSortType(sortField, sortType) {
      if (sortField != this.sortField) {
        return "asc";
      }

      if (this.isBlank(sortType)) {
        return "asc";
      } else if (sortType == "asc") {
        return "desc";
      } else {
        return "";
      }
    }
  }
};
</script>

<style scoped>
.produce-task-table {
  display: inline-block;
  position: relative;
  overflow: hidden;
  height: 100%;
  width: 100%;
}

.thead {
  width: 100%;
  background-color: #fff;
  height: 40px;
}

.thead .tr {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
}

.thead .td {
  flex: 1;
  text-align: center;
  font-weight: bold;
  overflow: hidden;
  white-space: nowrap;
  padding: 0 10px;
}

.thead .td.sortable {
  cursor: pointer;
}

.tbody {
  width: 100%;
  height: calc(100% - 90px);
  overflow-y: scroll;
}

.tbody .tr {
  display: flex;
  align-items: center;
  width: 100%;
}

.tbody .tr.selected {
  background-color: #ddd;
}

.tbody .td {
  flex: 1;
  overflow: hidden;
  word-wrap: break-word;
  text-align: center;
  padding: 0 10px;
  animation: fade-in 0.2s ease-out;
}

.tbody .gray-row {
  background-color: #f8f8f8;
}

.table-button-group {
  display: inline-block;
}

.table-multi-check-button {
  display: inline-block;
  text-align: center;
  border: none;
  height: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
}

.table-multi-check-button button:active {
  background-color: #ddd;
}

.table-multi-check-button .fa {
  text-align: left;
  line-height: 30px;
}
</style>