<template>
  <div :id="id" class="chart">123</div>
</template>

<script>
import Echarts from "echarts";

export default {
  name: "PerformanceChart",
  props: ["id", "min", "max", "len", "interval", "data", "name"],
  mounted() {
    this.draw();
  },
  data() {
    return {
      chart: ""
    };
  },
  methods: {
    draw() {
      let that = this;

      // 基于准备好的dom，初始化echarts实例
      let chart = Echarts.init(document.getElementById(that.id));
      that.chart = chart;
      window.addEventListener("resize", () => {
        chart.resize();
      });

      let emptyX = [];
      for (let i = 0; i < that.len; i++) {
        emptyX.push(i);
      }
      // 绘制图表
      chart.setOption({
        animation: false,
        title: {
          text: that.name,
          left: "center",
          padding: [0, 10],
          textStyle: {
            color: "#000",
            fontWeight: "normal",
            fontSize: 16,
            lineHeight: 30
          }
        },
        grid: {
          top: 40,
          left: 10,
          bottom: 0,
          right: 0,
          containLabel: true
        },
        xAxis: {
          show: false,
          type: "category",
          boundaryGap: false,
          data: emptyX,
          inverse: true
        },
        yAxis: {
          type: "value",
          min: that.min,
          max: that.max,
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          boundaryGap: false
        },
        series: that.data
      });
    }
  },
  watch: {
    data() {
      let option = this.chart.getOption();
      option.series = this.data;
      this.chart.setOption(option, true);
    }
  }
};
</script>

<style scoped>
.chart {
  background: #f8f8f8;
  width: calc(100% - 20px);
  height: calc(25% - 10px);
  margin: 10px;
  margin-top: 0;
  border-radius: 4px;
  /* border: 1px solid #eee; */
}
</style>

