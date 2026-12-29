<template>
  <div class="produce-task-page">
    <ProduceGroupMenu
      id="produce-group-menu"
      :status="status"
      :groups="groups"
      :overviews="overviews"
      :groupId="groupId"
      @groupChoose="onGroupChoose"
      @statusChoose="onStatusChoose"
    />
    <div id="task-table-part">
      <div id="list-tool-bar">
        <DatePicker id="date-picker" v-model="searchDate" @input="onSearchDateInput" />
        <InputGroup
          id="task-search-input-group"
          placeholder="搜索任务标识"
          v-model="searchVal"
          @keyup.enter.native="onSearchButtonClick"
          @clear="onSearchInputClear"
        />
        <button type="search" id="task-search-button" @click="onSearchButtonClick">
          <i class="fa fa-fw fa-search"></i>
        </button>
        <ToolBarButtonGroup
          id="tool-bar-button-group"
          v-show="checkedIds.length > 0"
          @click="onButtonGroupClick"
          :status="status"
        />
        <Pageable
          id="pageable"
          v-show="totalPage > 1 && checkedIds.length <= 0"
          :pageNumber="pageNumber"
          :totalPage="totalPage"
          @input="onPageNumberChange"
        />
      </div>
      <ProduceTaskTable
        id="produce-task-table"
        :pageData="pageData"
        :checkedIds="checkedIds"
        @check="onTaskCheck"
        @buttonClick="onTableButtonClick"
        @sort="onTableSort"
      />
      <TaskDetail id="task-detail" ref="taskDetail" />
    </div>
    <SubTaskPage ref="subTaskPage" />
  </div>
</template>

<script>
import ProduceGroupMenu from "@/components/produce_task_page/ProduceGroupMenu.vue";
import ProduceTaskTable from "@/components/produce_task_page/ProduceTaskTable.vue";
import DatePicker from "@/components/common/DatePicker.vue";
import InputGroup from "@/components/common/InputGroup.vue";
import Pageable from "@/components/common/Pageable.vue";
import ToolBarButtonGroup from "@/components/produce_task_page/ToolBarButtonGroup.vue";
import TaskDetail from "@/components/produce_task_page/TaskDetail.vue";
import SubTaskPage from "@/components/sub_task_page/SubTaskPage.vue";
import urls from "@/common/js/requestUrls";
import ws from "@/common/js/websocket";
import axios from "axios";

export default {
  name: "ProduceTaskPage",
  components: {
    ProduceGroupMenu,
    ProduceTaskTable,
    DatePicker,
    InputGroup,
    Pageable,
    ToolBarButtonGroup,
    TaskDetail,
    SubTaskPage
  },
  mounted() {
    this.requestGroups();
  },
  data() {
    return {
      // 机器组信息
      overviewWs: "",
      groups: [],
      overviews: [],

      // 选择的分组
      groupId: "",

      // 分页信息
      pageWs: "",
      status: "RUNNING",
      searchDate: new Date(),
      searchVal: "",
      pageNumber: 0,
      pageSize: 100,
      totalPage: 0,
      sortField: "",
      sortType: "",
      pageData: "",

      // 选中的任务
      checkedIds: []
    };
  },
  methods: {
    onGroupChoose(groupId) {
      this.groupId = groupId;
      this.pageNumber = 0;
      this.requestOverviews();
      this.requestPage();
    },
    onStatusChoose(status) {
      this.status = status;
      this.pageNumber = 0;
      this.requestPage();
    },
    onSearchDateInput(date) {
      this.searchDate = date;
      this.pageNumber = 0;
      this.requestOverviews();
      this.requestPage();
    },
    onSearchInputClear() {
      this.searchVal = "";
      this.requestOverviews();
      this.requestPage();
    },
    onSearchButtonClick() {
      this.pageNumber = 0;
      this.requestOverviews();
      this.requestPage();
    },
    onPageNumberChange(pageNumber) {
      this.pageNumber = pageNumber;
      this.requestPage();
    },
    onTableSort(sortField, sortType) {
      this.sortField = sortField;
      this.sortType = sortType;
      this.requestPage();
    },
    onTaskCheck(checkedIds) {
      this.checkedIds = checkedIds;
    },
    requestGroups() {
      let that = this;
      that.groups = [];
      axios.get(urls.groupMenu).then(function(response) {
        that.groups = response.data.data;

        if (that.groups.length > 0) {
          // 默认选中第一个并请求page
          that.groupId = !that.isBlank(that.groups[0])
            ? that.groups[0].value
            : "";
          that.requestOverviews();
          that.requestPage();
        } else {
          that.$toast("暂无数据");
        }
      });
    },
    requestOverviews() {
      let that = this;

      let groupId = that.groupId;
      let searchDate = that.isBlank(that.searchDate)
        ? ""
        : that.searchDate.format("yyyy-MM-dd");
      let searchVal = that.searchVal;

      if (!that.isBlank(groupId)) {
        // 先关闭原有WebSocket
        if (that.overviewWs) {
          that.overviewWs.close();
        }
        that.overviews = [];
        that.overviewWs = ws
          .connect(urls.taskOverview, {
            groupId: groupId,
            date: searchDate,
            searchVal: searchVal
          })
          .onmessage(function(message) {
            let overviews = JSON.parse(message.data);

            // 增加“全部任务”
            let all = {
              comment: "全部任务",
              count: 0,
              status: "ALL"
            };
            overviews.push(all);

            // 先插入再计算
            that.overviews = overviews;
            let allCount = 0;
            that.overviews.forEach((element, index) => {
              allCount += element.count;
            });
            all.count = allCount;
          });
      }
    },
    requestPage() {
      // 请求任务分页
      let that = this;

      // 清掉勾选项
      that.checkedIds = [];

      // 封装参数
      let params = {
        date: !this.isBlank(that.searchDate)
          ? that.searchDate.format("yyyy-MM-dd")
          : "",
        searchVal: that.searchVal,
        number: that.pageNumber,
        size: that.pageSize,
        taskStatus: that.status,
        groupId: that.groupId,
        sortField: that.sortField,
        sortType: that.sortType
      };

      if (!that.isBlank(params.groupId)) {
        if (that.pageWs) {
          that.pageWs.close();
        }

        that.pageData = [];
        that.pageWs = ws
          .connect(urls.taskPage, params)
          .onmessage(function(message) {
            let pageData = JSON.parse(message.data);
            that.pageData = pageData.content;
            that.totalPage = pageData.totalPages;
          });
      }
    },
    requestCommanders() {
      let that = this;
      return new Promise((resolve, reject) => {
        axios
          .get(urls.commanderOptions, {
            params: { groupId: that.groupId }
          })
          .then(function(response) {
            resolve(response.data.data);
          });
      });
    },
    requestOperate(name, params) {
      let that = this;
      that.$toast("请稍候", "info", 1000);
      axios
        .get(urls.taskOperate + "/" + name, {
          params: params
        })
        .then(function(response) {
          that.$toast("操作成功");
          that.checkedIds = [];
        });
    },
    onButtonGroupClick(name) {
      let that = this;

      let ids = "";
      that.checkedIds.forEach(id => {
        ids += id + ",";
      });
      switch (name) {
        case "ready":
          that.$confirm("确定生产文件已就绪吗？", 0).then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: ids
              });
            }
          });
          break;
        case "advance":
          that.$prompt("请输入优先级", 0).then(function(value) {
            that.requestOperate(name, {
              ids: ids,
              priority: value
            });
          });
          break;
        case "terminate":
          that.$confirm("确定要终止吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: ids
              });
            }
          });
          break;
        case "redo":
          that.requestCommanders().then(function(commanders) {
            that
              .$choose("请选择跳转到的流程", commanders)
              .then(function(value) {
                that.requestOperate("redo", {
                  ids: ids,
                  commanderId: value
                });
              });
          });
          break;
        case "pause":
          that.$confirm("确定要暂停吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: ids
              });
            }
          });
          break;
        case "resume":
          that.$confirm("确定要继续吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: ids
              });
            }
          });
          break;
      }
    },
    onTableButtonClick(name, task) {
      let that = this;

      switch (name) {
        case "detail":
          that.$refs.taskDetail.display(task);
          break;
        case "subTask":
          that.$refs.subTaskPage.display(task);
          break;
        case "ready":
          that.$confirm("确定生产文件已就绪吗？", 0).then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: task.id
              });
            }
          });
          break;
        case "advance":
          that.$prompt("请输入优先级", task.priority).then(function(value) {
            that.requestOperate(name, {
              ids: task.id,
              priority: value
            });
          });
          break;
        case "terminate":
          that.$confirm("确定要终止吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: task.id
              });
            }
          });
          break;
        case "redo":
          that.requestCommanders().then(function(commanders) {
            that
              .$choose("请选择跳转到的流程", commanders)
              .then(function(value) {
                that.requestOperate("redo", {
                  ids: task.id,
                  commanderId: value
                });
              });
          });
          break;
        case "pause":
          that.$confirm("确定要暂停吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: task.id
              });
            }
          });
          break;
        case "resume":
          that.$confirm("确定要继续吗？").then(function(value) {
            if (value) {
              that.requestOperate(name, {
                ids: task.id
              });
            }
          });
          break;
      }
    }
  }
};
</script>

<style scoped>
#task-table-part {
  vertical-align: top;
  display: inline-block;
  width: calc(100% - 250px);
  height: 100%;
}

#list-tool-bar {
  overflow: hidden;
  white-space: nowrap;
  width: 100%;
  height: 50px;
  background-color: #fff;
}

#list-tool-bar * {
  vertical-align: top;
}

#date-picker {
  position: absolute;
  margin-top: 10px;
  margin-left: 10px;
  width: 200px;
  z-index: 30;
}

#task-search-input-group {
  margin-top: 10px;
  margin-left: 220px;
  width: 200px;
}

#task-search-button {
  margin-top: 10px;
  margin-left: 10px;
  text-align: center;
  background-color: #eee;
  border: none;
  border-radius: 2px;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
}

#task-search-button .fa {
  line-height: 30px;
}

#task-search-button:active {
  background-color: #ddd;
}

#tool-bar-button-group {
  margin-top: 10px;
  margin-left: 60px;
}

#pageable {
  margin-top: 10px;
  margin-left: 60px;
}
</style>