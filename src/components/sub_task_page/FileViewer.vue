<template>
  <div v-if="!isBlank(content) && !isBlank(title)" class="cover">
    <div class="file-viewer">
      <div class="title">{{ title }}</div>
      <button class="close-button" @click="content = ''; title = ''">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="file-content">{{ content }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FileViewer",
  data() {
    return {
      title: "",
      content: ""
    };
  },
  methods: {
    display(title, content) {
      this.title = title;
      this.content = content;
    }
  }
};
</script>

<style scoped>
.cover {
  position: fixed;
  z-index: 220;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.1);
  animation: fade-in 0.2s ease-out;
}

.file-viewer {
  position: absolute;
  left: 20px;
  top: 20px;
  bottom: 20px;
  right: 20px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  animation: fade-in-down 0.2s ease-out;
  background-color: #fff;
}

.title {
  width: 100%;
  text-align: center;
  line-height: 50px;
  padding: 0 50px;
  overflow: hidden;
  text-overflow: ellipsis;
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

.file-switch {
  width: 100%;
  text-align: center;
  line-height: 50px;
}

.file-switch-button {
  text-align: center;
  background-color: #eee;
  border: none;
  border-radius: 2px 0 0 2px;
  height: 30px;
  padding: 0 10px;
  outline: none;
  cursor: pointer;
}

.file-switch-button:last-of-type {
  border-left: none;
  border-radius: 0 2px 2px 0;
}

.file-switch-button.active {
  background-color: #ddd;
}

.file-content {
  width: 100%;
  height: calc(100% - 50px);
  background-color: #f8f8f8;
  overflow: auto;
  white-space: pre;
  word-break: keep-all;
  padding: 10px;
  font-family: "Consolas", "Monaco", "Noto mono";
}
</style>