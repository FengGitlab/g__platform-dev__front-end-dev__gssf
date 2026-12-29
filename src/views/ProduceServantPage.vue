<template>
  <div class="produce-servant-page">
    <ServantMenu :servants="servants" @click="onServantClick" />
    <div class="echarts">
      <div v-show="displayIds.length <= 0" class="alert-none-choose">请先点选显示的机器</div>
      <PerformanceChart
        v-if="displayIds.length > 0"
        id="chart-cpu-usage"
        min="0"
        max="1"
        :len="recoredLen"
        class="servant-monitor-chart"
        name="CPU使用率"
        :data="cpuUsages"
      />
      <PerformanceChart
        v-if="displayIds.length > 0"
        id="chart-mem-usage"
        min="0"
        max="1"
        :len="recoredLen"
        class="servant-monitor-chart"
        name="内存使用率"
        :data="memUsages"
      />
      <PerformanceChart
        v-if="displayIds.length > 0"
        id="chart-io-read"
        min="0"
        max="4000"
        :len="recoredLen"
        class="servant-monitor-chart"
        name="IO读（MB/s）"
        :data="ioReads"
      />
      <PerformanceChart
        v-if="displayIds.length > 0"
        id="chart-io-write"
        min="0"
        max="4000"
        :len="recoredLen"
        class="servant-monitor-chart"
        name="IO写（MB/s）"
        :data="ioWrites"
      />
    </div>
  </div>
</template>

<script>
import PerformanceChart from "@/components/produce_servant_page/PerformanceChart.vue";
import ServantMenu from "@/components/produce_servant_page/ServantMenu.vue";
import urls from "@/common/js/requestUrls";
import ws from "@/common/js/websocket";
import axios from "axios";

export default {
  name: "ProduceServantPage",
  components: {
    ServantMenu,
    PerformanceChart
  },
  mounted() {
    this.requestServant();
  },
  data() {
    return {
      servantWs: "",
      dataCount: 0,
      displayIds: [],
      servants: [],
      cpuUsages: [],
      memUsages: [],
      ioReads: [],
      ioWrites: [],
      recoredLen: 100
    };
  },
  methods: {
    onServantClick(displayIds) {
      this.displayIds = displayIds;
    },
    requestServant() {
      // 请求机器信息
      let that = this;

      if (that.servantWs) {
        that.servantWs.close();
      }

      that.servants = [];
      that.servantWs = ws
        .connect(urls.servantInfo)
        .onmessage(function(message) {
          let servants = JSON.parse(message.data);
          let nextServants = [];
          servants.forEach(servant => {
            let prevServant = that.findServant(servant.id);
            if (prevServant) {
              servant.cpuUsages = that.unshiftAndKeepLength(
                prevServant.cpuUsages,
                servant.cpuUsage,
                that.recoredLen
              );
              servant.memUsages = that.unshiftAndKeepLength(
                prevServant.memUsages,
                servant.memUsage,
                that.recoredLen
              );
              servant.ioReads = that.unshiftAndKeepLength(
                prevServant.ioReads,
                servant.ioRead,
                that.recoredLen
              );
              servant.ioWrites = that.unshiftAndKeepLength(
                prevServant.ioWrites,
                servant.ioWrite,
                that.recoredLen
              );
              servant.color = prevServant.color;
            } else {
              servant.color = that.randomColor();
              servant.cpuUsages = [servant.cpuUsage];
              servant.memUsages = [servant.memUsage];
              servant.ioReads = [servant.ioRead];
              servant.ioWrites = [servant.ioWrite];
            }
          });
          that.servants = servants;
          that.updateUsages();
        });
    },
    findServant(servantId) {
      for (let servant of this.servants) {
        if (servant.id == servantId) {
          return servant;
        }
      }
      return false;
    },
    unshiftAndKeepLength(array, item, len) {
      // 保持数组长度
      if (this.isBlank(array)) {
        array = [];
      }
      if (array.length >= len) {
        array.splice(len - 1, array.length - len + 1);
      }
      array.unshift(item);
      return array;
    },
    updateUsages() {
      // 保存为echarts格式
      let that = this;

      that.cpuUsages = [];
      that.memUsages = [];
      that.ioReads = [];
      that.ioWrites = [];
      that.servants.forEach(servant => {
        if (that.displayIds.indexOf(servant.id) >= 0) {
          that.cpuUsages.push({
            id: servant.id,
            name: servant.comment,
            type: "line",
            showSymbol: false,
            hoverAnimation: false,
            lineStyle: {
              color: servant.color
            },
            data: servant.cpuUsages
          });
          that.memUsages.push({
            id: servant.id,
            name: servant.comment,
            type: "line",
            showSymbol: false,
            hoverAnimation: false,
            lineStyle: {
              color: servant.color
            },
            data: servant.memUsages
          });
          that.ioReads.push({
            id: servant.id,
            name: servant.comment,
            type: "line",
            showSymbol: false,
            hoverAnimation: false,
            lineStyle: {
              color: servant.color
            },
            data: servant.ioReads
          });
          that.ioWrites.push({
            id: servant.id,
            name: servant.comment,
            type: "line",
            showSymbol: false,
            hoverAnimation: false,
            lineStyle: {
              color: servant.color
            },
            data: servant.ioWrites
          });
        }
      });
    }
  }
};
</script>

<style scoped>
.produce-servant-page {
  width: 100%;
  height: 100%;
}

.echarts {
  display: inline-block;
  height: 100%;
  width: calc(100% - 507px);
  padding-top: 10px;
  overflow: auto;
}

.alert-none-choose {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  height: 40px;
  width: 200px;
  line-height: 40px;
  text-align: center;
  z-index: 10;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  background-color: #f8f8f8;
  animation: fade-in-down 0.2s ease-out;
}
</style>