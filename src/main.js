// Vue应用入口文件
import { createApp } from 'vue'
// 引入Pinia状态管理
import { createPinia } from 'pinia'

// 引入根组件
import App from './App.vue'
// 引入路由配置
import router from './router'

// 创建Vue应用实例
const app = createApp(App)

// 使用Pinia状态管理
app.use(createPinia())
// 使用路由
app.use(router)

// 挂载应用到DOM
app.mount('#app')
