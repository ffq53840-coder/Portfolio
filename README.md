# Portfolio

Poolfolio · 水面上的作品集

[访问网站](https://poolfolio-studio-155d675.sunlit-lotus-0501.chatgpt.site)

## 使用

index.html 为完整单文件版本，内置 CSS、交互代码、jQuery 3.6.0 和 jQuery Ripples 0.5.3。字体通过 Google Fonts 加载，不可用时使用系统字体。

在下载目录运行 `python -m http.server 8000`，打开 http://localhost:8000 。无需安装依赖或构建。

包括鼠标涟漪、漂浮图标、内凹池壁、池底文字、昼夜模式及内容编辑器。编辑内容保存在当前浏览器，可用 JSON 导入导出。

当前网站保留原访问权限；本仓库没有启用 GitHub Pages。

## 空间作品集

首页保留原泳池，并新增客厅及七个机位：泳池、关于我、客厅、电视、显示器、笔记本和手机。作品在设备屏幕内滚动浏览，支持前后对比、交互状态切换、返回和键盘 Esc。顶部可切换语言、昼夜与动效。

客厅背景、案例文案和演示画面均为占位素材。要更换背景，可在 `index.html` 中找到 `roomBG`，将其值换成图片 URL 或 data URL；画面容器为 `living-room-bg`。四类项目的标题、简介和配色集中在 `cases` 对象中。

屏幕中的默认视频由 `startDemo(video, state)` 生成，是静音循环的动画占位。需要换成真实作品时，可在该函数中按 `state` 设置 `video.src` 为对应视频地址，并跳过占位画面的 `srcObject` 设置；电视远景的占位视频在 `overviewVideo` / `overviewFrame` 处配置。

泳池底座作为单文件内嵌的独立文档运行；原有资料编辑器仍通过顶部「编辑资料」打开，已保存的个人资料继续使用浏览器本地存储。
