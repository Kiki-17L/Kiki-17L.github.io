---
title: 博客增强CMS
date: 2026-07-03 10:57:40
---

# 一、管理博客源代码

Hexo 这种基于 Node.js 的静态网站生成器，本质上是根据 **markdown 文件、静态资源文件**以及**网站配置文件**，生成静态网页

通常，我们将编译好的站点文件托管于如 Github Page 这样的静态网站托管平台

但这样却并没有利用 Github 提供的服务管理博客网站的源代码

为了方便管理源码，可以将其存放于 Github repo，然后配置 Github Action 来部署 Github Page（CD），而不是直接托管编译好的网站

只需要 `git push` 命令，即可一键部署我们的博客网站

```yaml
#.github/workflows/pages.yml

name: Pages

on:
  push:
    branches:
      - main # default branch

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          submodules: recursive
      - name: Use Node.js 24
        uses: actions/setup-node@v4
        with:
          node-version: "24"
      - name: Install Pandoc
        run: sudo apt-get update && sudo apt-get install -y pandoc
      - name: Cache NPM dependencies
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ runner.OS }}-npm-cache
          restore-keys: |
            ${{ runner.OS }}-npm-cache
      - name: Install Dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./public
  deploy:
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```



# 二、基于Git的内容管理

Decap CMS 原名 Netify CMS，是一个 Git-based 开源 CMS，他直接利用 Github API 来修改我们的远程仓库中的博客源代码

每一次请求都是一次 Merge，所以在本地修改之前，不要忘记先 `git fetch`



**快速整合：**

在站点目录创建 /admin，并放入两个文件

- /admin/index.html
- /admin/config.yml

```html
<!index.html>
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Content Manager</title>
  </head>
  <body>
    <!-- Include the script that builds the page and powers Decap CMS -->
    <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
  </body>
</html>
```



```yaml
#config.yml
backend:
  name: git-gateway
  branch: main # 要更新的分支(可选；默认为主分支)
  
# This line should *not* be indented
publish_mode: editorial_workflow

# This line should *not* be indented
media_folder: "source/img" # 媒体文件将存储在图片/上载下的Repo中。
public_folder: "/img" # 上传的媒体的src属性将以/images/uploads开头。

site_url: https://kiki-17l.github.io/ # 网站网址
display_url: https://kiki-17l.github.io/ # 显示网址

show_preview_links: false

editor:
  preview: false

locale: "zh_Hans"

collections: 
  - name: "posts" # 在路由中使用，例如：/admin/collections/blog。
    label: "Post" # 在用户界面中使用
    folder: "source/_posts/" # 存储文件的文件夹的路径。
    create: true # 允许用户在这个集合中创建新的文件。
    fields: # 每份文件的字段，通常是前面的内容。
      - { label: "顶部图",    name: "banner_img",   widget: "image",    required: false }
      - { label: "文章封面",  name: "index_img",    widget: "image",    required: false }
      - { label: "文章排序",  name: "sticky",       widget: "number",   required: false }
      - { label: "标题",      name: "title",        widget: "string"                    }
      - { label: "发布日期",  name: "date",         widget: "datetime", format: "YYYY-MM-DD HH:mm:ss", dateFormat: "YYYY-MM-DD", timeFormat: "HH:mm:ss", required: false }
      - { label: "更新日期",  name: "updated",      widget: "datetime", format: "YYYY-MM-DD HH:mm:ss", dateFormat: "YYYY-MM-DD", timeFormat: "HH:mm:ss", required: false }
      - { label: "标签",      name: "tags",         widget: "list",     required: false }
      - { label: "分类",      name: "categories",   widget: "list",     required: false }
      - { label: "关键词",    name: "keywords",     widget: "list",     required: false }
      - { label: "摘要",      name: "excerpt",      widget: "list",     required: false }
      - { label: "Math",      name: "math",         widget: "boolean",  required: false }
      - { label: "Mermaid",   name: "mermaid",      widget: "boolean",  required: false }
      - { label: "内容",      name: "body",         widget: "milkdown", required: false }

    nested:
      depth: 4
      summary: '{{path}}'
      subfolders: false

  - name: "pages"
    label: "Pages"
    files:
      - file: "source/about/index.md"
        name: "about"
        label: "关于"
        fields:
          - {label: "标题", name: "title", widget: "string"}
          - {label: "内容", name: "body", widget: "markdown", required: false}
          - {label: "评论", name: "comments", widget: "boolean", default: true, required: false}

# 如果你不是Fluid 主题，请删除以下配置，或者对文件路径及字段进行修改
  - name: "settings"
    label: "Settings"
    files:      
      - file: "source/_data/fluid_config.yml"
        name: "fluid"
        label: "Fluid 主题配置"
        editor:
          preview: true      # 是否开启编辑预览
        fields:
          - label: "首页"
            name: "index"
            widget: "object"
            collapsed: true   # 是否折叠显示
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
          - label: "文章页"
            name: "post"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图(默认)"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number" 
              - label: "文章封面图(默认)"
                name: "default_index_img"
                widget: "image"
                required: false
          - label: "归档页"
            name: "archive"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
          - label: "分类页"
            name: "category"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
          - label: "标签页"
            name: "tag"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
          - label: "关于页"
            name: "about"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
          - label: "友链页面"
            name: "links"
            widget: "object"
            collapsed: true
            fields:
              - label: "顶部图"
                name: "banner_img"
                widget: "image"
              - label: "高度"
                name: "banner_img_height"
                widget: "number"
              - label: "项目"
                name: "items"
                widget: "list"
                fields:
                  - {label: "网站名称", name: "title", widget: "string", required: false}
                  - {label: "网址描述", name: "intro", widget: "string", required: false}
                  - {label: "网站地址", name: "link", widget: "string", required: false}
                  - {label: "网站图片", name: "avatar", widget: "image", required: false}
```



创建 /source/_data/fluid_config.yml

```yaml
#/source/_data/fluid_config.yml
index:
  banner_img: /img/bg/math.jpg
  banner_img_height: 100
post:
  banner_img: /img/default.png
  banner_img_height: 70
  default_index_img:
archive:
  banner_img: /img/default.png
  banner_img_height: 80
category:
  banner_img: /img/default.png
  banner_img_height: 80
tag:
  banner_img: /img/default.png
  banner_img_height: 80
about:
  banner_img: /img/default.png
  banner_img_height: 80
links:
  banner_img: /img/default.png
  banner_img_height: 80

```



# 三、Decap CMS 集成 Milkdown 

Milkdown 是一个开源的前端 WYSIWYG Markdown 编辑器

我选择的理由：

- 支持 Math 块（复杂数学表达式）
- UI 比 Decap CMS 原生组件好看



在 node 环境下，编写例化函数，返回一个create 后的对象，并将此函数挂载到 window 变量上，最后编译，打包成 bundle

```js
import { Crepe } from '@milkdown/crepe'
import '@milkdown/crepe/theme/common/style.css'
import '@milkdown/crepe/theme/frame.css'
import { listener, listenerCtx } from '@milkdown/plugin-listener'

window.initMilkdown = function (el, value = '') {
  const editor = new Crepe({
    root: el,
    defaultValue: value,
  })
  editor.editor.use(listener)
  editor.editor.config((ctx) => {
    listener.markdownUpdated((ctx, markdown, prevMarkdown) => {
      el.dispatchEvent(
        new CustomEvent('input', {
          detail: {
            markdown: markdown,
          },
          bubbles: true,
          composed: true
        })
      )
    })
  })
  editor.create()

  return editor
}
```



编写 Decap CMS Widget 注册脚本

Decap CMS 提供两个接口

-  createClass
- h（alias for `React.createElement`）

提供一个 Widget 注册接口

- CMS.registerWidget

```js
const MilkdownControl = createClass({
  handleInput: function(e) {
    this.props.onChange(e.nativeEvent.detail.markdown);
  },

  render: function() {
    var value = this.props.value;
    return h('div', {
      id: this.props.forID,
      className: this.props.classNameWrapper,
      value: value ? value : '',
      onInput: this.handleInput,
      ref: (el) => {
        if (!el || this._editor) return
        this._editor = window.initMilkdown(el, value || '')
        this._editor.onInput?.(this.handleInput)
      }
    });
  },
});

CMS.registerWidget('milkdown', MilkdownControl)
```

最后，将注册脚本，bundle 都导入到 `index.html`，修改 `config.yml` 即可使用自定义的 Milkdown Widget



数据关联的实现：

在生成编辑器 Crepe 的时候配置一个 listener（官方 API），每当内容有变化时，派遣一个自定义事件，input，将 markdown 值也塞到 detail 里

在 createElement 时，传参 onInput，这样这个 React 组件就和 crepe 的 listener 关联起来了

❗注意：onInput 接受的参数 e 事件对象不是浏览器原生 Event ，而是 React 系统里面的 synthesis event，与之对应的原生 Event 是 e.nativeEvent
