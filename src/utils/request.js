import axios from 'axios'
import { ElMessage } from 'element-plus'
import useUserStore from '@/store/modules/user'
const request = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 10000,
})
request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()

    if (userStore.token) {
      config.headers.token = userStore.token
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

request.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code === 200) {
      return Promise.resolve(res)
    } else {
      ElMessage({
        type: 'error',
        message: res.message || '请求失败',
      })
      return Promise.reject(res)
    }
  },
  (error) => {
    let message = ''
    if (error.response) {
      const status = error.response.status
      switch (status) {
        case 401:
          message = '未登录'
          break
        case 403:
          message = '登录过期，请重新登录'
          break
        case 404:
          message = '网络请求不存在'
          break
        case 500:
          message = '服务器出现问题'
          break
        default:
          message = error.response.data?.message || '未知错误'
          break
      }
    } else {
      message = '网络异常，请检查您的网络连接'
    }

    ElMessage({
      type: 'error',
      message,
    })
    return Promise.reject(error)
  },
)

export default request
