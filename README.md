# 智能项目任务管理系统

一个基于React的高科技风格项目任务管理平台，支持PC端和移动端自适应。

## 功能特性

### 🎯 核心功能
- **项目管理**：创建、编辑、跟踪项目进度
- **任务管理**：看板视图、任务分配、状态跟踪
- **进度可视化**：甘特图、进度图表、实时统计
- **团队协作**：成员管理、权限控制、实时通知
- **数据分析**：项目绩效分析、团队效率统计

### 🎨 设计特色
- **高科技风格**：深色主题、渐变效果、毛玻璃质感
- **响应式设计**：完美适配PC端、平板、手机
- **流畅动画**：Framer Motion驱动的交互动画
- **直观界面**：现代化UI设计，操作简单直观

### 📊 数据可视化
- 项目进度趋势图
- 团队绩效分析
- 任务完成统计
- 实时数据仪表板

## 技术栈

- **前端框架**：React 18
- **路由管理**：React Router DOM
- **样式方案**：Styled Components
- **动画库**：Framer Motion
- **图表库**：Recharts
- **拖拽功能**：React Beautiful DnD
- **图标库**：React Icons

## 快速开始

### 环境要求
- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 启动开发服务器
```bash
npm start
# 或
yarn start
```

项目将在 http://localhost:3000 启动

### 构建生产版本
```bash
npm run build
# 或
yarn build
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Dashboard/      # 仪表板组件
│   ├── Layout/         # 布局组件
│   ├── Projects/       # 项目管理组件
│   ├── Tasks/          # 任务管理组件
│   └── Analytics/      # 数据分析组件
├── pages/              # 页面组件
│   ├── Dashboard.js    # 仪表板页面
│   ├── Projects.js     # 项目管理页面
│   ├── Tasks.js        # 任务管理页面
│   ├── Analytics.js    # 数据分析页面
│   └── Settings.js     # 设置页面
├── App.js              # 主应用组件
└── index.js            # 应用入口
```

## 主要页面

### 📊 仪表板
- 项目概览统计
- 最近项目列表
- 待办任务提醒
- 最近活动记录

### 📁 项目管理
- 项目列表（网格/列表视图）
- 项目创建/编辑
- 项目进度跟踪
- 项目搜索筛选

### ✅ 任务管理
- 看板视图（拖拽排序）
- 任务创建/编辑
- 任务状态跟踪
- 优先级管理

### 📈 数据分析
- 项目进度分析
- 团队绩效统计
- 任务完成趋势
- 效率指标监控

### ⚙️ 设置
- 个人资料管理
- 通知设置
- 外观偏好
- 系统配置

## 响应式设计

### 桌面端 (>1024px)
- 侧边栏导航
- 多列布局
- 完整功能展示

### 平板端 (768px-1024px)
- 可折叠侧边栏
- 自适应网格
- 触摸友好界面

### 移动端 (<768px)
- 全屏导航
- 单列布局
- 手势操作支持

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 开发说明

### 主题配置
项目使用Styled Components的主题系统，可以在`src/App.js`中修改主题配置：

```javascript
const theme = {
  colors: {
    primary: '#00d4ff',
    secondary: '#0099cc',
    // ... 其他颜色配置
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
  }
};
```

### 组件开发
- 使用Styled Components编写样式
- 遵循组件化开发原则
- 保持代码可读性和可维护性

### 动画效果
- 使用Framer Motion实现动画
- 保持动画流畅自然
- 考虑性能影响

## 部署说明

### 构建优化
```bash
npm run build
```

构建后的文件将生成在`build`目录中，可以部署到任何静态文件服务器。

### 环境变量
创建`.env`文件配置环境变量：

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_VERSION=1.0.0
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

如有问题或建议，请通过以下方式联系：

- 邮箱：support@projectmanager.com
- 项目地址：https://github.com/your-username/project-task-manager

---

**注意**：这是一个前端原型项目，主要用于展示UI设计和交互效果。实际生产环境需要连接后端API和数据库。
