# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules, optimized for displaying Markdown documentation.

## 项目使用方式

### 安装依赖
```bash
npm install
```

### 运行开发服务器
```bash
npm run dev
```
运行后，在浏览器中访问 http://localhost:5173 即可查看应用。

### 构建生产版本
```bash
npm run build
```
构建后的文件会生成在 `dist` 目录中。

### 预览生产构建
```bash
npm run preview
```

## 功能特点
- 支持 Markdown 文档查看，包括代码高亮和响应式设计
- 简洁的导航菜单，可访问首页、API 文档和 API 详解
- 使用 React 和 Vite 构建，开发体验流畅

## 官方插件
Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
