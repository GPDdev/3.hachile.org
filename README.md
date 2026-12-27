# Gunpowder Atlas

<div align="center"><a href="https://3.hachile.org/"><img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub_Pages-3.hachile.org-3869ff"></a> <a href="LICENSE"><img alt="Code license MIT" src="https://img.shields.io/badge/code-MIT-101010"></a></div>

[在线浏览](https://3.hachile.org/) / [使用](#使用) / [本地运行](#本地运行) / [维护与贡献](#维护与贡献) / [许可](#许可)

从上海的地铁图、香港的闸机和牛津的河畔，走进 Gunpowder 的项目和文章。界面参考 [Ansyn Lab](https://ansyn.me/)，代码独立实现。页面默认英文，可切换为中文。

## 使用

拖动地球或用方向键转动，按 Home 回到初始视角。点击城市名称查看相关项目或文章。在手机上，语言开关位于右上角菜单中。浏览器会记住语言选择。

| 页面 | 内容 |
| --- | --- |
| [首页](https://3.hachile.org/) | 动态排字、城市坐标和目录 |
| [作品](https://3.hachile.org/work/) | 软件、游戏和研究项目 |
| [文章](https://3.hachile.org/writing/) | 按类型和主题筛选文章 |
| [关于](https://3.hachile.org/about/) | 个人介绍、简历和社群入口 |

## 本地运行

静态页面已提交。用 Python 3 从仓库根目录启动本地服务器，无需安装前端依赖。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8000/)。GitHub Pages 从 main 分支根目录发布。

## 维护与贡献

修改 `build.mjs` 中的内容后，用 Node.js 执行以下命令，将生成的四个页面一起提交。布局、交互和地球渲染分别在 `assets/style.css`、`assets/main.js`、`assets/globe.js` 中。

```sh
node build.mjs
node --check assets/main.js
node --check assets/globe.js
```

提交前在桌面和手机宽度下检查导航、城市切换、语言和文章筛选。欢迎通过 [Issues](https://github.com/GPDdev/3.hachile.org/issues) 提供复现路径和屏幕尺寸。

## 许可

本仓库原创代码采用 [MIT](LICENSE)。个人图像、标识、文章和作品归各自权利人所有。字体 Poppins、Chivo Mono 采用 SIL OFL。地球使用 world-atlas 的 Natural Earth 地图数据，`assets/projection.js` 打包了 d3-geo 和 topojson-client 及其依赖。第三方许可见 [licenses](licenses/)。
