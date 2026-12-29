<template>
  <div class="queuer-table">
    <div class="thead" :style="{'padding-right': isMobile() ? 0 : '17px'}">
      <div class="tr">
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
        <div class="td sortable" style="flex: 3" @click="onSortClick('errResultPath')">
          操作
          <i
            class="fa fa-fw"
            :class="'errResultPath' == sortField && !isBlank(sortType)? 'fa-sort-' + sortType : 'fa-sort'"
          ></i>
        </div>
      </div>
    </div>
    <div class="tbody">
      <div
        class="tr"
        v-for="(queuer, index) of queuers"
        :key="queuer.id"
        :class="[{'gray-row': index % 2 == 0}, {'selected': selectedId == queuer.id}]"
        @click="selectedId = queuer.id"
      >
        <div
          class="td"
          v-for="(col, index) of tableCols"
          :key="index"
          :style="{flex: (col.width)}"
        >{{ isBlank(col.value(queuer)) ? "-" : col.value(queuer) }}</div>
        <div class="td" style="flex: 3">
          <QueuerButtonGroup :queuer="queuer" @click="onButtonGroupClick($event, queuer)" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import QueuerButtonGroup from '@/components/sub_task_page/QueuerButtonGroup.vue'
import urls from '@/common/js/requestUrls'
import axios from 'axios'

export default {
  name: 'QueuerTable',
  components: {
    QueuerButtonGroup
  },
  props: ['queuers'],
  data() {
    return {
      tableCols: [
        {
          label: 'ID',
          width: 3,
          field: 'id',
          sortable: true,
          value(queuer) {
            return queuer.id
          }
        },
        {
          label: '指令',
          width: 10,
          field: 'script',
          sortable: true,
          value(queuer) {
            return queuer.script
          }
        },
        {
          label: '状态',
          width: 3,
          field: 'queuerStatus',
          sortable: true,
          value(queuer) {
            return queuer.formattedQueuerStatus
          }
        },
        {
          label: '机器',
          width: 4,
          field: 'produceServant',
          sortable: true,
          value(queuer) {
            return queuer.produceServant ? queuer.produceServant.comment : ''
          }
        },
        {
          label: '开始时间',
          width: 5,
          field: 'startTime',
          sortable: true,
          value(queuer) {
            return queuer.startTime
          }
        },
        {
          label: '结束时间',
          width: 5,
          field: 'endTime',
          sortable: true,
          value(queuer) {
            return queuer.endTime
          }
        },
        {
          label: '耗时',
          width: 2,
          value(queuer) {
            return queuer.formattedTimeConsuming
          }
        }
      ],
      sortField: '',
      sortType: '',
      selectedId: ''
    }
  },
  methods: {
    requestLog(queuerId) {
      let that = this
      that.$toast('请稍候', 'info', 1000)
      axios
        .get(urls.fullQueuer, {
          params: {
            id: queuerId
          }
        })
        .then(function(response) {
          let fullQueuer = response.data.data
          let std = fullQueuer.stdResult
          let err = fullQueuer.errResult
          that.$emit('log', std, err)
        })
    },
    requestFile(queuerId, path) {
      let that = this
      axios
        .get(urls.genFile, {
          params: {
            id: queuerId,
            path: path
          },
          timeout: 1000 * 60
        })
        .then(function(response) {
          that.$emit('file', path, response.data.data)
        })
    },
    onButtonGroupClick(name, queuer) {
      let that = this

      switch (name) {
        case 'log':
          that.requestLog(queuer.id)
          break
        case 'file':
          let result = queuer.stdResult
          if (
            that.isBlank(result) ||
            !JSON.parse(result) ||
            !JSON.parse(result).tempFiles ||
            JSON.parse(result).tempFiles.length <= 0
          ) {
            that.$toast('未生成中间文件')
          } else {
            let files = JSON.parse(result).tempFiles

            let choices = []
            files.forEach(file => {
              choices.push({
                label: file,
                value: file
              })
            })

            that.$choose('请选择读取的文件', choices).then(function(path) {
              that.requestFile(queuer.id, path)
            })
          }
          break
        default:
          break
      }
    },
    onSortClick(field) {
      this.sortType = this.calcSortType(field, this.sortType)
      if (this.sortType) {
        this.sortField = field
      } else {
        this.sortField = ''
      }
      this.$emit('sort', this.sortField, this.sortType)
    },
    calcSortType(sortField, sortType) {
      if (sortField != this.sortField) {
        return 'asc'
      }

      if (this.isBlank(sortType)) {
        return 'asc'
      } else if (sortType == 'asc') {
        return 'desc'
      } else {
        return ''
      }
    }
  }
}
</script>

<style scoped>
.queuer-table {
  display: inline-block;
  width: calc(100% - 350px);
  height: calc(100% - 50px);
}

.thead {
  height: 40px;
  background-color: #fff;
  margin-top: 50px;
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
  height: calc(100% - 40px);
  overflow-y: scroll;
}

.tbody .tr {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 30px;
}

.tbody .td {
  flex: 1;
  animation: fade-in 0.2s ease-out;
  overflow: hidden;
  word-wrap: break-word;
  text-align: center;
  padding: 0 10px;
}

.tbody .tr.selected {
  background-color: #ddd;
}

.tbody .gray-row {
  background-color: #f8f8f8;
}
</style>