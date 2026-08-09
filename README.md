<p align="center">
  <img src="public/avatar.png" width="120" alt="素材统一化企鹅头像" />
</p>

# 批量抠图、描边、渐变投影素材处理

Material Stylizer 是一个免费、隐私优先的浏览器素材处理工具。批量抠图、描边、渐变、投影、
风格效果和高清放大均在访问者的设备上执行，图片不会上传到本项目服务器。

**在线使用：[https://sucai-style-maker.zimu0115.chatgpt.site](https://sucai-style-maker.zimu0115.chatgpt.site)**

## 功能

- 批量导入、批量抠图与 PNG 导出
- 多层描边、渐变遮挡和透明素材投影
- 原色、半调、黑白、网格、波点和渐变风格
- 浏览器本地高清 2× / 4×
- 浏览器本地抠图，默认输出透明 PNG
- 新建画布、图片缩放、拖拽定位和双指缩放

## 隐私与抠图

抠图使用 `@imgly/background-removal` 在浏览器内运行。首次使用时需下载并缓存约 40MB 的量化模型，
之后可直接复用缓存。只下载程序和模型，用户导入的图片不会上传。

## 本地开发

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

## 开源许可

本项目代码按 [GNU Affero General Public License v3](LICENSE) 发布。你可以修改、再分发和商业使用代码，
但必须履行 AGPL v3 的完整义务，包括在网络上运行修改版时向用户提供对应源码。

如果你需要将本项目用于闭源或不遵守 AGPL 的商业产品，请通过 GitHub 联系仓库所有者洽谈单独授权。
单独授权仅能覆盖本项目原创部分；你仍需自行处理 `@imgly/background-removal` 等第三方组件的商业授权。

## 品牌不随代码授权

「素材统一化」、「Material Stylizer」、企鹅头像、官方图标与其他品牌识别元素不包含在 AGPL 代码授权中。
未经书面授权，不得用它们对修改版、分发版或商业服务进行命名、宣传，也不得暗示获得官方认可。
详见 [品牌与商标政策](TRADEMARKS.md) 与 [素材使用说明](ASSETS.md)。

## 第三方组件

- [IMG.LY background-removal-js](https://github.com/imgly/background-removal-js) — AGPL-3.0
- ONNX Runtime Web 及其依赖项的许可见 `public/ThirdPartyLicenses.json`
- `public/textures/crease*.png` 是单独授权的第三方视觉素材，不属于 AGPL 代码许可；分发修改版时请自行替换或取得授权

Copyright © 2026 sakuraoxo-clio. 本程序不提供任何明示或暗示保证。
