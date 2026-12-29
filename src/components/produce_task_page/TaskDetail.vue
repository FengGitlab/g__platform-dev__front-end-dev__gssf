<template>
  <div v-if="!isBlank(detail)" class="cover">
    <div class="task-detail blur">
      <button class="close-button" @click="detail = ''">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="table">
        <div class="tr" v-for="(row, index) of tableRows" :key="index">
          <div class="td">{{ row.label }}</div>
          <div class="td">{{ isBlank(row.value()) ? "-" : row.value() }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TableButtonGroup from "@/components/produce_task_page/TableButtonGroup.vue";

export default {
  name: "TaskDetail",
  components: {
    TableButtonGroup,
  },
  data() {
    return {
      detail: ""
    };
  },
  computed: {
    tableRows() {
      let detail = this.detail;
      return [
        {
          label: "ID",
          value() {
            return detail.id;
          }
        },
        {
          label: "标识",
          value() {
            return detail.name;
          }
        },
        {
          label: "状态",
          value() {
            return detail.formattedTaskStatus;
          }
        },
        {
          label: "进度",
          value() {
            return detail.produceCommander ? detail.produceCommander.name : "";
          }
        },
        {
          label: "创建时间",
          value() {
            return detail.createTime;
          }
        },
        {
          label: "开始时间",
          value() {
            return detail.startTime;
          }
        },
        {
          label: "结束时间",
          value() {
            return detail.endTime;
          }
        },
        {
          label: "耗时",
          value() {
            return detail.formattedTimeConsuming;
          }
        },
        {
          label: "资源目录",
          value() {
            return detail.dataDirPath;
          }
        },
        {
          label: "输出目录",
          value() {
            return detail.outputDirPath;
          }
        }
      ];
    }
  },
  methods: {
    display(detail) {
      this.detail = detail;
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
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.task-detail {
  position: absolute;
  left: 0;
  top: 20%;
  right: 0;
  margin: auto;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  background-color: #fff;
  width: 1000px;
  height: 370px;
  padding: 10px;
  overflow: auto;
  animation: fade-in-down 0.2s ease-out;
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

.table {
  width: 100%;
  height: calc(100% - 40px);
  margin-top: 40px;
  overflow: auto;
}

.tr {
  display: flex;
  align-items: center;
  min-height: 30px;
}

.tr .td {
  text-align: center;
  padding: 0 10px;
  word-break: break-all;
}

.tr .td:first-of-type {
  font-weight: bold;
  text-align: right;
  flex: 1;
}

.tr .td:last-of-type {
  text-align: left;
  flex: 5;
}
</style>