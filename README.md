# 岳惠萌 · 个人作品集

这是一个纯静态个人作品集站点。所有视频均压缩后保存在 `assets/videos/` 内，点击作品卡片即可在当前页面弹窗直接播放，不跳转 B 站、YouTube 等外部链接。

## 本地预览

直接双击 `index.html`，用 Edge 或 Chrome 打开即可预览。

如需更接近线上环境，也可以在本目录运行：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080/`。

## 已包含的功能

- 5 部本地视频：剧情短片、纪录片、探店短片，打开网页后直接播放
- 4 张线下活动物料海报，支持点击放大与上一张 / 下一张切换
- 3 种作品排版：瀑布流、网格、列表，选择后自动记住
- 深色 / 浅色主题切换，选择后自动记住
- 视频弹窗支持播放进度、音量、全屏、上一部 / 下一部、键盘方向键与 ESC 关闭
- 响应式布局，适配电脑与手机
- 无后端、无构建步骤，可直接部署到 GitHub Pages

## 上传到 GitHub Pages

> 注意：上传的是 `site` 文件夹 **内部** 的文件，不是外层的「作品集」文件夹。

### 方式一：网页上传（推荐）

1. 登录 GitHub，点击右上角 `+` → `New repository`。
2. 仓库名称建议填写 `<你的GitHub用户名>.github.io`（个人主页根地址），或 `portfolio`（项目地址）。
3. 创建空仓库后，点击 `uploading an existing file`。
4. 把 `site` 文件夹中的以下内容全部拖进上传区：
   - `index.html`
   - `styles.css`
   - `app.js`
   - `config.js`
   - `favicon.svg`
   - `.nojekyll`
   - `assets` 文件夹（包含 `images` 与 `videos`）
5. 点击 `Commit changes` 提交。
6. 进入仓库 `Settings` → `Pages`。
7. 在 `Build and deployment` 中选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`，点击 `Save`。
8. 等待 1–3 分钟，页面顶部会出现访问地址：
   - 仓库名为 `<用户名>.github.io`：`https://<用户名>.github.io/`
   - 仓库名为 `portfolio`：`https://<用户名>.github.io/portfolio/`

当前最大视频约 19.6 MB，低于 GitHub 网页单文件 25 MB 限制，可直接上传。

### 方式二：命令行上传

在 `site` 目录打开终端：

```powershell
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

随后同样在仓库 `Settings` → `Pages` 中启用 `main` 分支 `/ (root)`。

## 修改内容

### 修改文字、作品标题和视频信息

编辑 `config.js`：

- `intro`：首页简介
- `aboutText`：关于区个人介绍
- `videos`：5 部视频的标题、分类、时长、封面、视频路径和描述
- `materials`：4 张活动物料的标题和描述
- `stats` / `directions`：首页数字与创作方向

### 设置默认主题和排版

编辑 `index.html` 第一行：

```html
<html lang="zh-CN" data-theme="dark" data-layout="masonry">
```

- `data-theme`：`dark` 或 `light`
- `data-layout`：`masonry`、`grid` 或 `list`

### 替换视频

1. 将新视频压缩为 `.mp4`（建议 H.264 编码、1080p 以内、单文件小于 25 MB）。
2. 放入 `assets/videos/`。
3. 同步修改 `config.js` 中对应作品的 `src` 和 `poster`。

### 替换封面或海报

将图片放入 `assets/images/`，并修改 `config.js` 中对应的图片路径。

## 目录结构

```text
site/
├─ index.html
├─ styles.css
├─ app.js
├─ config.js
├─ favicon.svg
├─ .nojekyll
└─ assets/
   ├─ images/   # 视频封面与活动物料
   └─ videos/   # 本地 MP4 视频
```
