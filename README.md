# Kia Bai Portfolio

泳池主题的中英双语静态作品集，交互灵感来自 [kiabai.me](https://kiabai.me/)。当前版本以泳池为首页，点击浮标即可打开 LockedIn AI、CourierVerse 和 Dark Sand 的详情。[线上预览](https://portfolio-public.trustworthyhedgehog5.chatgpt.site/)

## 桌面别墅框架

在庭院右侧点「推门进客厅」。电视通往体感游戏案例占位页；卧室书桌的显示器和手机分别使用 LockedIn AI 与 CourierVerse 演示详情。顶部「空间导航」支持直达，链接片段如 `#living/game`、`#bedroom/pc`、`#bedroom/app`。房间布局、设备热区与导航位于 `src/shell.html`。

## 修改网站

- `src/pool.html` 包含泳池、水波、漂浮图标、悬停预览和首页资料。要让所有访客看到新的默认资料，请修改这里的默认数据。
- `src/shell.html` 包含作品详情、页面切换、返回泳池和顶部控件。文件中的占位符在构建时会替换成泳池页面。
- `index.html` 是生成的独立网页，包含全部交互。当前项目预览素材是示意图，可替换为实际截图或视频。

## 本地预览

在仓库根目录运行以下命令。构建需要 Node.js，预览命令使用 Python 3。

```sh
node scripts/build.mjs
python -m http.server 8000
```

打开 http://localhost:8000 。每次改完源码后重新运行构建并刷新浏览器。将源码和生成的 `index.html` 一起提交。任意静态网站服务器都可以托管这个 HTML 文件。

## 交接给其他模型

让新模型打开此仓库的 `main` 分支，先读这份说明，再编辑对应的 `src` 文件。验证时可依次尝试鼠标悬停预览、手机点按作品、从详情返回泳池。线上预览目前由 Codex Sites 托管，GitHub 提交与线上发布是两个独立步骤。
