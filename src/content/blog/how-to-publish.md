---
title: '示例：从一份 Markdown 到一篇博客'
description: '不用后台编辑器。新建 Markdown 文件、写好标题和正文，推送到 GitHub 后网站就会自动更新。'
pubDate: 2026-09-23
tags: ['写作', '建站']
theme: workflow
draft: true
---

> 这篇文章是操作示例，熟悉发布流程后可以删除。

这个博客的文章都放在 `src/content/blog/`。每篇文章是一个 Markdown 文件，文件名会成为网址的一部分。

## 新建文章

复制现有的 `.md` 文件，改一个英文文件名，例如 `first-note.md`。文件开头的区域叫作 frontmatter：

```yaml
---
title: '我的第一篇文章'
description: '用一句话介绍文章。'
pubDate: 2026-09-24
tags: ['随笔']
theme: journal
---
```

在第二个 `---` 下方写正文。普通段落直接输入；用 `##` 写小标题；用 `-` 写列表。

## 本地预览

在项目目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址，修改文章时页面会自动刷新。

## 发布更新

把修改提交并推送到 GitHub 的 `main` 分支。项目里的 GitHub Actions 会自动构建网站，几分钟后就能在博客地址看到新文章。

如果还没准备好公开某篇文章，在 frontmatter 里加上 `draft: true`；它就不会出现在构建后的站点里。
