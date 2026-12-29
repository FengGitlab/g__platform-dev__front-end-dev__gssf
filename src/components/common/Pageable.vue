<template>
  <div class="pageable">
    <button :title="0" @click="onPageClick(0)">
      <i class="fa fa-angle-double-left"></i>
    </button>
    <button
      class="page-button"
      v-for="page of pages"
      :key="page"
      @click="onPageClick(page)"
      :class="{'active': pageNumber == page}"
    >{{ page + 1 }}</button>
    <button :title="totalPage" @click="onPageClick(totalPage - 1)">
      <i class="fa fa-angle-double-right"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "Pageable",
  props: ["pageNumber", "totalPage"],
  methods: {
    onPageClick(pageNumber) {
      this.$emit("input", pageNumber);
    }
  },
  computed: {
    pages() {
      // 计算总长度为9个的分页按钮
      let pageNumber = this.pageNumber;
      let totalPage = this.totalPage;
      if (isNaN(pageNumber) || pageNumber < 0) {
        pageNumber = 0;
      }
      if (isNaN(totalPage) || totalPage < 0) {
        totalPage = 0;
      }
      let maxPrevLen = pageNumber;
      let maxNextLen = totalPage - pageNumber - 1;
      let start;
      let end;
      if (maxPrevLen + maxNextLen <= 9) {
        start = 0;
        end = totalPage - 1;
      } else if (maxPrevLen <= 4 && maxNextLen > 4) {
        start = pageNumber - maxPrevLen;
        end = pageNumber + 8 - maxPrevLen;
        if (end >= totalPage) {
          end = totalPage - 1;
        }
      } else if (maxPrevLen > 4 && maxNextLen <= 4) {
        start = pageNumber - 8 + maxNextLen;
        end = pageNumber + maxNextLen;
        if (start <= 0) {
          start = 0;
        }
      } else {
        start = pageNumber - 4;
        end = pageNumber + 4;
      }
      let pageArray = [];
      for (let i = start; i <= end; i++) {
        pageArray.push(i);
      }
      return pageArray;
    }
  }
};
</script>

<style scoped>
.pageable {
  display: inline-block;
  border-radius: 2px;
  overflow: hidden;
  background-color: #eee;
}

button {
  display: inline-block;
  text-align: center;
  background: none;
  min-width: 30px;
  padding: 0 5px;
  height: 30px;
  line-height: 30px;
  outline: none;
  cursor: pointer;
  border: none;
}

button.active {
  background-color: #ddd;
}

button .fa {
  line-height: 30px;
}
</style>