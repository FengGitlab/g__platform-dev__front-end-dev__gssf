// const baseUrl = "http://172.10.13.20:8060";
// const baseWsUrl = "ws://172.10.13.20:8060";
// const baseUrl = "http://192.168.2.12:4021";
// const baseWsUrl = "ws://192.168.2.12:4021";
const baseUrl = "http://192.168.2.12:8060";
const baseWsUrl = "ws://192.168.2.12:8060";

export default {
  groupMenu: baseUrl + "/rest/produce-group/menu",
  taskOverview: baseWsUrl + "/ws/rest/produce-task/overview",
  taskPage: baseWsUrl + "/ws/rest/produce-task/info",
  commanderOptions: baseUrl + "/rest/produce-task/commander-options",
  taskOperate: baseUrl + "/rest/produce-task/operate",
  subTask: baseWsUrl + "/ws/rest/produce-queuer/info",
  fullQueuer: baseUrl + "/rest/produce-queuer",
  genFile: baseUrl + "/rest/produce-queuer/gen-file",
  servantInfo: baseWsUrl + "/ws/rest/produce-servant/info",
}