# Playground

在这个演练场中，您可以实时测试 `z-kit` 的工具函数。

<script setup>
import { ref, onMounted } from 'vue'

const code = ref(`// 测试数据操作函数
const id = generateId()
console.log('Generated ID:', id)

const users = [
  { name: 'Alice', age: 25, role: 'admin' },
  { name: 'Bob', age: 30, role: 'user' },
  { name: 'Charlie', age: 35, role: 'admin' }
]

const grouped = groupBy(users, 'role')
console.log('Grouped by role:', grouped)`)

const output = ref('')
const isRunning = ref(false)

const utils = {
  generateId() { return Math.random().toString(36).substring(2) + Date.now().toString(36) },
  groupBy(arr, key) {
    return arr.reduce((acc, item) => {
      const k = item[key]
      if (!acc[k]) acc[k] = []
      acc[k].push(item)
      return acc
    }, {})
  },
  deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj
    if (obj instanceof Date) return new Date(obj.getTime())
    if (obj instanceof Array) return obj.map(item => utils.deepClone(item))
    const cloned = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) cloned[key] = utils.deepClone(obj[key])
    }
    return cloned
  },
  merge(target, ...sources) {
    return sources.reduce((acc, source) => {
      for (const key in source) {
        if (source.hasOwnProperty(key)) {
          if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
            acc[key] = utils.merge(acc[key] || {}, source[key])
          } else {
            acc[key] = source[key]
          }
        }
      }
      return acc
    }, { ...target })
  },
  unique(arr) { return [...new Set(arr)] },
  flatten(arr) { return arr.reduce((acc, item) => acc.concat(Array.isArray(item) ? utils.flatten(item) : item), []) },
  find(arr, predicate) {
    for (const item of arr) {
      if (predicate(item)) return item
    }
    return undefined
  },
  pick(obj, keys) {
    return keys.reduce((acc, key) => { if (key in obj) acc[key] = obj[key]; return acc }, {})
  },
  omit(obj, keys) {
    const result = { ...obj }
    keys.forEach(key => delete result[key])
    return result
  },
  sortBy(arr, key) {
    return [...arr].sort((a, b) => a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0)
  },
  isBrowser() { return typeof window !== 'undefined' && typeof document !== 'undefined' },
  isNode() {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') return false
    return typeof process !== 'undefined' && typeof process.versions !== 'undefined' && typeof process.versions.node !== 'undefined'
  },
  isMobile() {
    if (!utils.isBrowser()) return false
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  },
  isTablet() {
    if (!utils.isBrowser()) return false
    const ua = navigator.userAgent.toLowerCase()
    if (ua.includes('ipad')) return true
    if (/(android)/i.test(ua) && window.innerWidth > 768 && window.innerWidth <= 1024) return true
    if (window.innerWidth > 768 && window.innerWidth <= 1024) return true
    return false
  },
  isDesktop() { return utils.isBrowser() && !utils.isMobile() && !utils.isTablet() },
  isDevelopment() { return typeof process !== 'undefined' && process.env.NODE_ENV === 'development' },
  isProduction() { return typeof process !== 'undefined' && process.env.NODE_ENV === 'production' },
  formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')
    return format.replace('YYYY', year).replace('MM', month).replace('DD', day).replace('HH', hours).replace('mm', minutes).replace('ss', seconds)
  },
  debounce(fn, delay, options = {}) {
    let timer = null
    let isLeadingCalled = false
    const { leading = false, trailing = leading ? false : true } = options
    return function(...args) {
      if (timer === null && leading && !isLeadingCalled) { fn(...args); isLeadingCalled = true }
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => { if (trailing) fn(...args); timer = null; isLeadingCalled = false }, delay)
    }
  },
  throttle(fn, delay) {
    let lastTime = 0
    return function(...args) {
      const now = Date.now()
      if (now - lastTime >= delay) { fn(...args); lastTime = now }
    }
  },
  getCountdown(target) {
    const now = Date.now()
    const diff = Math.max(0, new Date(target) - now)
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000)
    }
  },
  formatCountdown(target, format = 'DD天HH时mm分ss秒') {
    const { days, hours, minutes, seconds } = utils.getCountdown(target)
    const pad = (n) => String(n).padStart(2, '0')
    return format.replace('DD', pad(days)).replace('D', days).replace('HH', pad(hours)).replace('H', hours).replace('mm', pad(minutes)).replace('m', minutes).replace('ss', pad(seconds)).replace('s', seconds)
  },
  getTimestamp(date) { return new Date(date).getTime() },
  getTimestampSeconds(date) { return Math.floor(new Date(date).getTime() / 1000) },
  formatFileSize(bytes) {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  },
  getFileExtension(filename) { return filename.split('.').pop()?.toLowerCase() || '' },
  isImage(filename) { return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'].includes(utils.getFileExtension(filename)) },
  isVideo(filename) { return ['mp4', 'webm', 'ogg', 'mov', 'avi', 'wmv'].includes(utils.getFileExtension(filename)) },
  isAudio(filename) { return ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a'].includes(utils.getFileExtension(filename)) },
  isDocument(filename) { return ['doc', 'docx', 'pdf', 'txt', 'xls', 'xlsx', 'ppt', 'pptx'].includes(utils.getFileExtension(filename)) },
  isArchive(filename) { return ['zip', 'rar', '7z', 'tar', 'gz', 'bz2'].includes(utils.getFileExtension(filename)) }
}

const runCode = async () => {
  isRunning.value = true
  output.value = 'Running...\n'
  try {
    const sandbox = { ...utils, Date, console: { log: (...args) => { output.value += args.map(arg => typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)).join(' ') + '\n' } } }
    const keys = Object.keys(sandbox)
    const values = Object.values(sandbox)
    const fn = new Function(...keys, code.value)
    await fn(...values)
    output.value += '\n✅ Execution completed!'
  } catch (error) {
    output.value += `\n❌ Error: ${error.message}`
  } finally {
    isRunning.value = false
  }
}

const clearOutput = () => { output.value = '' }

onMounted(() => { runCode() })
</script>

<div style="border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; max-width: 100%;">
  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: #1e293b; color: #94a3b8; font-size: 14px;">
    <span>main.ts</span>
    <div>
      <button style="background: #22c55e; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 14px; margin-right: 8px;" :disabled="isRunning" @click="runCode">{{ isRunning ? 'Running...' : '▶ Run' }}</button>
      <button style="background: #64748b; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 14px;" @click="clearOutput">🗑 Clear</button>
    </div>
  </div>
  <textarea v-model="code" spellcheck="false" placeholder="Enter your code here..." style="width: 100%; min-height: 200px; padding: 12px; font-family: monospace; font-size: 14px; line-height: 1.6; background: #0f172a; color: #e2e8f0; border: none; resize: vertical; box-sizing: border-box;"></textarea>
  <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: #0f172a; color: #94a3b8; font-size: 14px;">
    <span>Output</span>
  </div>
  <pre style="margin: 0; padding: 12px; min-height: 100px; font-family: monospace; font-size: 13px; line-height: 1.6; background: #0f172a; color: #22c55e; white-space: pre-wrap; word-wrap: break-word;">{{ output }}</pre>
</div>

## 使用说明

1. **编辑代码**：在上方编辑器中修改代码
2. **运行代码**：点击「▶ Run」按钮执行代码
3. **查看输出**：下方面板会显示 `console.log` 的输出

## 可用的工具函数

### 数据操作
- `generateId()` - 生成唯一 ID
- `groupBy(arr, key)` - 按指定键分组数组
- `deepClone(obj)` - 深拷贝对象
- `merge(target, ...sources)` - 合并对象
- `unique(arr)` - 数组去重
- `flatten(arr)` - 扁平化数组
- `find(arr, predicate)` - 查找元素
- `pick(obj, keys)` - 选取指定属性
- `omit(obj, keys)` - 删除指定属性
- `sortBy(arr, key)` - 按指定键排序

### 环境判断
- `isBrowser()` - 是否浏览器环境
- `isNode()` - 是否 Node.js 环境
- `isMobile()` - 是否移动端
- `isTablet()` - 是否平板设备
- `isDesktop()` - 是否桌面设备
- `isDevelopment()` - 是否开发环境
- `isProduction()` - 是否生产环境

### 日期时间
- `formatDate(date, format)` - 格式化日期
- `debounce(fn, delay, options)` - 防抖函数
- `throttle(fn, delay, options)` - 节流函数
- `getCountdown(target)` - 获取倒计时
- `formatCountdown(target, format)` - 格式化倒计时
- `getTimestamp(date)` - 获取时间戳（毫秒）
- `getTimestampSeconds(date)` - 获取时间戳（秒）

### 文件处理
- `formatFileSize(bytes)` - 格式化文件大小
- `getFileExtension(filename)` - 获取文件扩展名
- `isImage(filename)` - 是否图片文件
- `isVideo(filename)` - 是否视频文件
- `isAudio(filename)` - 是否音频文件
- `isDocument(filename)` - 是否文档文件
- `isArchive(filename)` - 是否压缩文件