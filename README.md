# 天羽的杂货商店

一个基于 Astro 的静态博客，支持 Markdown 文章、标签搜索、深色模式和 RSS，适合免费部署到 GitHub Pages。

## 本地启动

需要 Node.js 20.3 以上。进入本目录运行：

```bash
npm install
npm run dev
```

打开终端显示的本地地址。正式构建可运行 `npm run build`，生成的网站位于 `dist/`。

## 修改博客信息

- 博客名称、署名和介绍：`src/lib/site.ts`
- 关于页面：`src/pages/about.astro`
- 颜色和布局：`src/styles/global.css`
- 网站图标：`public/favicon.svg`

## 写新文章

在 `src/content/blog/` 新建一个英文文件名的 `.md` 文件。可以复制 `hello-shop.md` 的格式：

```yaml
---
title: '文章标题'
description: '一句话简介'
pubDate: 2026-09-24
tags: ['随笔']
theme: journal
---

正文从这里开始。
```

`theme` 可选 `journal`、`workflow`、`ideas`，决定文章封面的颜色。`draft: true` 会让文章在网站构建时隐藏。网址来自文件名，例如 `hello-shop.md` 对应 `/posts/hello-shop/`。仓库里已有的三篇文章是示例，请在公开发布前修改或删除。

## 免费部署到 GitHub Pages

1. 在 GitHub 新建公开仓库。若仓库名是 `你的用户名.github.io`，网址就是 `https://你的用户名.github.io/`；其他仓库名对应 `https://你的用户名.github.io/仓库名/`。
2. 将本目录推送到仓库的 `main` 分支。可用 GitHub Desktop 完成，也可在终端运行：

   ```bash
   git init -b main
   git add .
   git commit -m "Create blog"
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

3. 在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
4. 打开 **Actions** 页面，等待 `Deploy blog to GitHub Pages` 工作流成功。以后推送新文章会自动更新网站。

不买域名也能上线。若以后购买独立域名，再配置 GitHub Pages 的 Custom domain 和 DNS 即可。

## 说明

GitHub Pages 托管的是静态页面，因此这里没有登录、后台写作或自建评论系统。文章搜索在浏览器本地进行，RSS 地址为 `/rss.xml`。文章标题、封面、排版等视觉元素为本站原创实现，没有使用参考站点的图片或代码。
