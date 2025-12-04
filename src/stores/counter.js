// 计数器状态管理模块
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 定义并导出计数器store
export const useCounterStore = defineStore('counter', () => {
  // 状态：计数器数值
  const count = ref(0)
  
  // 计算属性：双击计数（计数器数值的两倍）
  const doubleCount = computed(() => count.value * 2)
  
  // 方法：增加计数
  function increment() {
    count.value++
  }

  // 暴露状态、计算属性和方法
  return { count, doubleCount, increment }
})
