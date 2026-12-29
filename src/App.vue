<template>
  <div id="app">
    <div id="nav">
      <div id="logo" class="nav-part">
        <a href="./">欧比特生产调度系统</a>
      </div>
      <router-link tag="div" to="/" class="nav-part">任务列表</router-link>
      <router-link tag="div" to="/servant" class="nav-part">机器监控</router-link>
    </div>
    <keep-alive>
      <router-view id="router-view" />
    </keep-alive>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  overflow: hidden;
}

#nav {
  width: 100%;
  height: 40px;
  line-height: 40px;
  background-color: #26a;
  overflow: hidden;
  white-space: nowrap;
}

.nav-part {
  display: inline-block;
  width: 150px;
  text-align: center;
  height: 100%;
  cursor: pointer;
  color: #fff;
  font-size: 18px;
}

.nav-part.router-link-exact-active {
  background-color: #159;
}

#logo {
  width: 250px;
}

#logo a {
  color: #fff;
  text-decoration: none;
  font-size: 18px;
  font-weight: bold;
  display: block;
}

#router-view {
  position: relative;
  width: 100%;
  height: calc(100% - 40px);
  display: inline-block;
}
</style>
