// 路由配置文件
import { createRouter, createWebHistory } from 'vue-router'

// 创建路由实例
const router = createRouter({
  // 使用HTML5历史模式
  history: createWebHistory(import.meta.env.BASE_URL),
  // 路由规则数组（当前为空，可根据需要添加路由）
  routes: [],
})

// 导出路由实例
export default router
