<div align="center">

# <img src="assets/title.svg" alt="运动会秩序册生成系统" width="600" />

[![Svelte](https://img.shields.io/badge/Svelte-5.x-ff3e00?logo=svelte&style=flat-square)](https://svelte.dev)
[![Vite](https://img.shields.io/badge/Vite-8.x-646cff?logo=vite&style=flat-square)](https://vitejs.dev)
[![Pnpm](https://img.shields.io/badge/Pnpm-8.x-yellow?logo=pnpm&style=flat-square)](https://pnpm.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/anccnuer/sport-meeting-book-web?style=flat-square)](https://github.com/anccnuer/sport-meeting-book-web/stargazers)
[![GitHub Issues](https://img.shields.io/github/issues/anccnuer/sport-meeting-book-web?style=flat-square)](https://github.com/anccnuer/sport-meeting-book-web/issues)

> 在浏览器本地解析 Excel 文件，一键生成 Word 格式的运动会秩序册。数据不上传服务器，完全离线可用。

</div>

## ✨ 功能特性

- 📄 **Excel 解析** — 支持 `.xlsx` 格式，本地解析无需后端
- 📊 **数据筛选** — 支持按年级、班级、项目、性别多维度筛选查询
- 📝 **Word 生成** — 一键导出 `.docx` 格式的秩序册文档
- 📋 **成绩单生成** — 按 1-2 / 3-4 / 5-6 年级组分别导出 `.xlsx` 成绩记录表（田赛、投掷、径赛、接力四类版式）
- 🔒 **完全离线** — 所有数据处理在浏览器本地完成，隐私安全
- 🎨 **响应式设计** — 适配桌面端与移动端
- ⚡ **极速构建** — 基于 Vite + Svelte 5 构建，热更新即时生效

## 🚀 快速开始

### 前置需求

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) 8+

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/anccnuer/sport-meeting-book-web.git
cd sport-meeting-book-web

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

打开浏览器访问 `http://localhost:5173` 即可使用。

## 📖 使用说明

1. **上传 Excel 文件** — 点击上传区域选择 `.xlsx` 格式的运动员名单
2. **筛选查询** — 选择年级、班级、项目、性别等条件进行筛选
3. **生成 Word** — 点击生成按钮下载秩序册 `.docx` 文件
4. **导出成绩单** — 按年级组分别下载成绩记录表 `.xlsx`，参赛者已预填，成绩与排名留空

### Excel 文件格式

| 列 | 说明 |
|---|---|
| 学号 | 4 位数字编号 |
| 姓名 | 学生姓名 |
| 年级 | 1-6 年级 |
| 班级 | 班级编号 |
| 项目 | 比赛项目名称 |
| 性别 | 男 / 女 |

## 🛠️ 技术栈

| 技术 | 用途 |
|---|---|
| [Svelte 5](https://svelte.dev) | UI 框架 |
| [Vite 8](https://vitejs.dev) | 构建工具与开发服务器 |
| [Tailwind CSS](https://tailwindcss.com) | 样式处理 |
| [alasql](https://alasql.org) | 浏览器内 SQLite 查询引擎 |
| [docx](https://docx.js.org) | Word 文档生成 |
| [exceljs](https://github.com/exceljs/exceljs) | 成绩单 xlsx 生成 |
| [read-excel-file](https://github.com/alexey-t/read-excel-file) | Excel 文件解析 |
| [file-saver](https://github.com/eligrey/FileSaver.js) | 文件下载 |

## 📁 项目结构

```
sport-meeting-book-web/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   └── title.svg              # Project title logo
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── title.svg               # Static copy of title logo
│   └── data.xlsx          # 示例数据
├── src/
│   ├── assets/
│   │   └── title.woff2          # Custom title font
│   ├── App.svelte         # Main application component
│   ├── main.js            # App entry point
│   ├── app.css            # Global styles + @font-face declaration
│   └── lib/
│       ├── Counter.svelte    # File upload & filter panel
│       ├── Table.svelte      # Data table display
│       ├── WordButton.svelte # Word export button
│       ├── ScoreSheetPanel.svelte  # Score sheet download panel
│       ├── scoreSheet/       # 成绩单规格/取数/xlsx 生成
│       ├── tools.js          # Excel parsing & data processing
│       └── createTable.js    # Table generation utility
├── index.html
├── vite.config.js
├── svelte.config.js
├── package.json
├── pnpm-lock.yaml
├── LICENSE
├── CONTRIBUTING.md
└── README.md
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -am 'feat: description'`)
4. 推送分支 (`git push origin feature/your-feature`)
5. 打开 Pull Request

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。

---

<p align="center">Made with ❤️ using <a href="https://svelte.dev">Svelte</a> & <a href="https://vitejs.dev">Vite</a></p>