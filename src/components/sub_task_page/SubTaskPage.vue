<template>
  <div v-show="!isBlank(task)" class="cover">
    <div class="sub-task-page">
      <button class="close-button" @click="onCloseClick">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <ProcessMenu
        :processes="processes"
        :commanderId="commanderId"
        :title="task.name"
        @click="onGroupClick"
      />
      <Pageable
        class="sub-pageable"
        v-show="totalPage > 1"
        :pageNumber="pageNumber"
        :totalPage="totalPage"
        @input="onPageNumberChange"
      />
      <QueuerTable :queuers="queuers" @log="showLog" @file="showFile" @sort="onTableSort"/>
      <LogViewer ref="logViewer" />
      <FileViewer ref="fileViewer" />
    </div>
  </div>
</template>

<script>
import ProcessMenu from "@/components/sub_task_page/ProcessMenu.vue";
import QueuerTable from "@/components/sub_task_page/QueuerTable.vue";
import Pageable from "@/components/common/Pageable.vue";
import LogViewer from "@/components/sub_task_page/LogViewer.vue";
import FileViewer from "@/components/sub_task_page/FileViewer.vue";
import urls from "@/common/js/requestUrls";
import ws from "@/common/js/websocket";

export default {
  name: "SubTaskPage",
  components: {
    ProcessMenu,
    QueuerTable,
    Pageable,
    LogViewer,
    FileViewer
  },
  data() {
    return {
      task: "",
      subTaskWs: "",
      processes: [],
      queuers: [],
      commanderId: "",
      pageNumber: 0,
      pageSize: 100,
      totalPage: 0,
      sortField: "",
      sortType: ""
    };
  },
  methods: {
    display(task) {
      this.task = task;
      this.requestQueuers();
    },
    requestQueuers() {
      let that = this;
      if (!that.isBlank(that.task)) {
        // 先关闭原有WebSocket
        if (that.subTaskWs) {
          that.subTaskWs.close();
        }

        that.queuers = [];
        that.subTaskWs = ws
          .connect(urls.subTask, {
            taskId: that.task.id,
            commanderId: that.commanderId,
            number: that.pageNumber,
            size: that.pageSize,
            sortField: that.sortField,
            sortType: that.sortType
          })
          .onmessage(function(message) {
            let data = JSON.parse(message.data);
            let queuers = that.commanderId
              ? data.filter(d => d.process.commanderId == that.commanderId)[0].queuers
              : data[0].queuers;
            let processes = [];
            data.forEach(element => {
              processes.push(element.process);
            });
            that.processes = processes;
            that.queuers = queuers.content;
            that.totalPage = queuers.totalPages;
          });
      }
    },
    showLog(std, err) {
      this.$refs.logViewer.display(std, err);
    },
    showFile(path, data) {
      this.$refs.fileViewer.display(path, data);
    },
    onGroupClick(commanderId) {
      this.commanderId = commanderId;
      this.pageNumber = 0;
      this.requestQueuers();
    },
    onCloseClick() {
      this.task = "";
      this.processes = [];
      this.queuers = [];
      this.commanderId = "";
      this.pageNumber = 0;
      this.totalPage = 0;
      if (this.subTaskWs) {
        this.subTaskWs.close();
      }
    },
    onPageNumberChange(pageNumber) {
      this.pageNumber = pageNumber;
      this.requestQueuers();
    },
    onTableSort(sortField, sortType) {
      this.sortField = sortField;
      this.sortType = sortType;
      this.requestQueuers();
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  position: -ms-page;
  z-index: 200;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.sub-task-page {
  position: absolute;
  left: 10px;
  top: 10px;
  bottom: 10px;
  right: 10px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  animation: fade-in-down 0.2s ease-out;
  background-color: #fff;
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
  z-index: 10;
}

.close-button:active {
  background-color: #ddd;
}

.close-button .fa {
  line-height: 30px;
}

.sub-pageable {
  position: absolute;
  top: 10px;
  left: 360px;
}
</style>