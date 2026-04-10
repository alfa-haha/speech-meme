# 🚀 SpeechMeme.org - 任务分解与开发规划


> **MVP 仅做 PNG 的导出与（桌面端）复制；不做 GIF/JPG/WebP；从 0 开始新建 Next.js + Fabric.js 项目。**


## 📈 流量增长运营专项（新增：2026-03-03）

### 任务1：建 6 个页面路由（`/editor`、4个着陆页、`/examples`）

#### 1.1 路由方式确认（App Router）

* [x] 确认当前项目使用 App Router（已存在 `src/app/`）。
* [x] 新增路由统一放在 `src/app/<route>/page.tsx`（不是 `pages/`）。
* [x] 如存在旧的同名路由冲突（如 `pages/editor.tsx`），先登记并处理，避免重复路由。

#### 1.2 创建 `/editor`（先跑通最小可用版）

* [x] 新建目录：`src/app/editor/`
* [x] 新建文件：`src/app/editor/page.tsx`
* [x] 新建文件：`src/app/editor/EditorClient.tsx`（使用 `'use client'`）
* [x] 将首页工具区编辑器逻辑抽成复用组件（优先复用 `src/components/editor/MemeEditor.tsx`，避免复制两份逻辑）。
* [x] `page.tsx` 输出结构包含：H1 标题 + 编辑器组件 + 底部简介文案。
* [x] 底部补充 2-4 条 FAQ（先复用首页已存在 FAQ 文案）。
* [ ] 最低可用标准：`/editor` 页面可访问、可编辑、可导出 PNG。
* [ ] 参数预设迭代项（第二阶段）：支持 `img/style/text/preset` 中任意 1-2 个参数。

#### 1.3 创建 4 个着陆页（复用同一模板）

* [x] 新建路由：`src/app/speech-bubble-generator/page.tsx`
* [x] 新建路由：`src/app/add-speech-bubble-to-image/page.tsx`
* [x] 新建路由：`src/app/transparent-speech-bubble-png/page.tsx`
* [x] 新建路由：`src/app/no-watermark-speech-bubble/page.tsx`
* [x] 每个页面包含统一最小结构：H1 + 3步骤 + 卖点一句话 + `Open Editor` 按钮 + 2-4 条 FAQ。
* [x] `Open Editor` 按钮统一跳转 `/editor`。
* [x] 页面文案明确强调：Free / No watermark / Private / Transparent PNG。
* [x] 排除项：不出现 GIF maker 或 GIF 导出相关描述。
* [x] 可选优化：抽公共模板组件（如 `src/components/landing/LandingPageTemplate.tsx`）减少重复代码。

#### 1.4 创建 `/examples`（Day2 必做）

* [x] 新建目录：`src/app/examples/`
* [x] 新建文件：`src/app/examples/page.tsx`
* [x] 页面包含 H1：`Examples`
* [x] 首版放 10 个示例卡片（占位图 + 标题 + `Remix` 按钮）。
* [x] 每个 `Remix` 按钮跳转 `/editor`（首版可不带参数）。
* [ ] 第二阶段迭代：`Remix` 带预设参数跳转到 `/editor`。
* [ ] 第二阶段迭代：占位图替换为正式示例图（R2/静态资源）。

#### 1.5 开发验证与上线验收

* [x] 本地验证：`npm run dev` 后逐个访问 6 个路由，确保非 404。
* [ ] 功能验证：`/editor` 页面中可看到编辑器并成功导出 PNG。
* [x] 跳转验证：4 个着陆页与 `/examples` 的按钮均可打开 `/editor`。
* [x] 内容验证：所有新页包含可抓取文本（H1、步骤、FAQ），不是纯组件壳。
* [ ] 线上验收地址逐一检查：
* [ ] `https://speechmeme.org/editor`
* [ ] `https://speechmeme.org/speech-bubble-generator`
* [ ] `https://speechmeme.org/add-speech-bubble-to-image`
* [ ] `https://speechmeme.org/transparent-speech-bubble-png`
* [ ] `https://speechmeme.org/no-watermark-speech-bubble`
* [ ] `https://speechmeme.org/examples`

#### 1.6 交付物清单（完成任务1时应具备）

* [x] 6 个新路由代码已合入，页面全部可访问。
* [x] 编辑器逻辑完成复用抽离（无重复核心逻辑）。
* [x] 路由页基础 SEO 内容已补齐（H1 + 说明 + FAQ）。
* [ ] 任务1验收项全部打勾并记录验证日期。



---

# 里程碑总览（M0 → M5）

* **M0 初始化**：项目骨架、主题、部署
* **M1 画布基座**：Fabric 初始化、图片上传与适配
* **M2 气泡 & 文字**：样式、尾巴、透明、文字绑定
* **M3 导出 & 复制（仅 PNG）**：导出、复制、操作区与反馈
* **M4 SEO & Gallery（静态）**：可抓取内容与示例页
* **M5 打磨 & RC**：容错、动效、a11y、轻量埋点

> 优先级说明：**P0 > P1 > P2**

---

# 任务分解表（文件级 + 优先级 + 里程碑）

| 路径 / 文件                                      | 任务说明                                                              | 优先级 | 里程碑 | DoD（完成定义）           |
| -------------------------------------------- | ----------------------------------------------------------------- | --: | --- | ------------------- |
| **/package.json**                            | 新建 Next 项目；添加 `fabric`, `clsx`（可选 `framer-motion`）脚本              |  P0 | M0  | `dev/build/lint` 正常 |
| **/tailwind.config.ts**                      | 暗色主题、色板（背景#1E1E2F / 主色#6C63FF）、圆角/阴影                              |  P0 | M0  | 全站色板统一              |
| **/src/app/globals.css**                     | 基础样式、字体引入（Inter/Noto Sans）、滚动条微调                                  |  P0 | M0  | 首屏样式正确              |
| **/src/app/layout.tsx**                      | 全局布局、`<html lang="en">`、Header/Footer 占位                          |  P0 | M0  | 布局渲染稳定              |
| **/src/app/page.tsx**                        | 首页骨架：Hero(H1) + 编辑器容器 + SEO 区占位                                   |  P0 | M0  | 首次部署可访问             |
| **/src/components/ui/Header.tsx**            | Logo、导航（Gallery / About / GitHub）                                 |  P1 | M0  | 固定顶部 `<nav>`        |
| **/src/components/ui/Footer.tsx**            | 版权 & 免责声明（仅无文字作品可展示）                                              |  P1 | M0  | 语义化 `<footer>`      |
| **/src/lib/fabric/canvas.ts**                | `initCanvas(ref)`：Fabric 初始化、尺寸/dpr、自适应                           |  P0 | M1  | 画布实例化成功             |
| **/src/components/editor/MemeEditor.tsx**    | 编辑器容器：左栏 / 画布 / 底部操作区布局                                           |  P0 | M1  | 三区布局稳定              |
| **/src/components/editor/ImageDropzone.tsx** | 拖拽/点击上传；类型/大小校验；错误提示                                              |  P0 | M1  | 选择或拖入即显示            |
| **/src/lib/fabric/image.ts**                 | 背景图加载与适配（最长边≤容器80%，等比）                                            |  P0 | M1  | 不拉伸/不溢出             |
| **/src/components/editor/Toolbar.tsx**       | 左侧 Tabs 容器（Bubble / Text / Export）                                |  P1 | M1  | 切换不抖动               |
| **/public/bubbles/*.svg**                    | 气泡素材：rounded/rectangle/bruh ×（left/center/right）                  |  P0 | M2  | 6–9 个 SVG 可用        |
| **/src/lib/fabric/bubble.ts**                | `addBubble(style, tail, transparent)`：加载 SVG、拖拽/缩放/删除             |  P0 | M2  | 气泡可操作               |
| **/src/components/editor/BubblePanel.tsx**   | 样式选择、尾巴方向、透明开关（即点即加）                                              |  P0 | M2  | 面板联动正常              |
| **/src/lib/fabric/text.ts**                  | `addTextbox()`：`fabric.Textbox` 多行、自动换行、对齐、字符上限（≤120）             |  P0 | M2  | 文本排版稳定              |
| **/src/components/editor/TextPanel.tsx**     | 字体/字号/颜色（精简 2–3 选项）、对齐                                            |  P0 | M2  | UI 改动即生效            |
| **/src/lib/fabric/bind.ts**                  | 气泡与文字 `group/ungroup`：联动缩放/移动                                     |  P1 | M2  | 绑定后不跑位              |
| **/src/lib/store/settings.ts**               | `localStorage`：样式/尾巴/透明/字体等持久化                                    |  P1 | M2  | 刷新恢复设置              |
| **/src/components/editor/BottomActions.tsx** | 底部按钮：`Generate` `Copy` `Download` `Start New`                     |  P0 | M3  | 状态/禁用明确             |
| **/src/lib/fabric/export.ts**                | **仅 PNG**：`toDataURL({format:'png', multiplier:2, maxSize:2048})` |  P0 | M3  | 导出 < 2s             |
| **/src/lib/fabric/clipboard.ts**             | **仅桌面端**：`ClipboardItem('image/png')` 复制；特性检测                     |  P0 | M3  | Discord 粘贴成功        |
| **/src/components/ui/Toast.tsx**             | 成功/失败提示（3s 自动消失）                                                  |  P1 | M3  | 明确反馈                |
| **/src/lib/fabric/undoRedo.ts**              | 快照：保存/撤销/重做（深度≈10，节流入栈）                                           |  P2 | M3  | 基础可撤销               |
| **/src/app/(seo)/SeoSections.tsx**           | 首页 SEO 组件：Features / How / Examples / FAQ / About（SSR）            |  P0 | M4  | H1–H3 合规            |
| **/src/app/(seo)/FaqJsonLd.tsx**             | FAQ JSON-LD                                                       |  P1 | M4  | 富结果校验通过             |
| **/src/app/sitemap.ts**                      | 输出 `/` 与 `/gallery` 站点地图                                          |  P1 | M4  | 可抓取                 |
| **/src/app/robots.txt**                      | 允许索引核心页                                                           |  P1 | M4  | 规则正确                |
| **/src/app/gallery/page.tsx**                | 静态示例网格（仅无文字图），返回入口明显                                              |  P1 | M4  | 可索引/懒加载             |
| **/public/gallery/***                        | 示例图片与 `alt` 文案                                                    |  P1 | M4  | 图片加载快               |
| **/src/lib/compat/featureDetection.ts**      | 平台检测：移动端隐藏 Copy；Safari 降级提示                                       |  P1 | M5  | 显隐逻辑正确              |
| **/src/components/ui/LoadingBubble.tsx**     | 💬 漂浮加载动效（上传/导出时显示）                                               |  P2 | M5  | 动效不卡顿               |
| **/src/lib/a11y/aria.ts**                    | aria-label、键盘：`Esc` 退出编辑、`Del` 删除                                 |  P2 | M5  | 基础 a11y 过           |
| **/src/lib/metrics/events.ts**               | 轻量埋点：pv、generate、copy、download 次数                                 |  P2 | M5  | 可开关上报               |
| **/README.md**                               | 启动/构建/限制（仅 PNG；Copy 仅桌面端）                                         |  P2 | M5  | 一读可跑通               |

> **已删除/不再出现的项**：GIF/JPG/WebP 相关的导出与任何复制支持；“Discord-friendly GIF”标签；GIF 序列合成与 Worker。

---

## 里程碑验收清单（DoD by Milestone）

### **M0 初始化**

* Next.js(App Router)+Tailwind+字体就绪；Header/Hero/Footer 渲染；Vercel 部署可访问。

### **M1 画布基座**

* 上传图片可显示在 Fabric 画布，尺寸适配；左侧/底部区域占位完好，窗口缩放不变形。

### **M2 气泡 & 文字**

* 可添加/拖拽/删除气泡；文字可编辑且自动换行，`group` 绑定后联动缩放；设置刷新后恢复。

### **M3 导出 & 复制（仅 PNG）**

* `Generate` 导出 **PNG**（≤2048px，<2s）；桌面端 `Copy` 在 Discord/Reddit 可直接粘贴；移动端自动隐藏 Copy；所有操作有 Toast 反馈。

### **M4 SEO & Gallery**

* 下方 SEO 文本区 SSR 输出（Features/How/Examples/FAQ/About）；FAQ JSON-LD 通过测试；/gallery 可索引、图片懒加载。

### **M5 打磨 & RC**

* 异常与降级（类型/尺寸/复制失败）有提示；轻量动效与 a11y 基线完成；埋点可启用；发布 RC tag。

---

## 风险与缓解（仅保留与本决定相关）

* **导出性能（大图）**：导出前按目标尺寸设定 `multiplier` 或限制最长边，必要时提示降级。
* **复制兼容性**：仅桌面端显示 Copy；Safari/微信内置浏览器降级为 Download 并提示原因。
* **文字排版**：统一使用 `fabric.Textbox` + 固定内边距 + 字符上限（≤120），避免溢出。

---

## 工程约定（确保“简洁稳定”）

* Fabric 逻辑集中在 `/lib/fabric/*`；UI 组件不直接操作 Canvas。
* 所有 SEO 文本 **SSR 输出**（不在客户端注入）。
* 每完成一个里程碑打 tag（可回滚）。

---




** Tasklist 清单（带勾选框）**

---

# ✅ M0 初始化（项目骨架与部署）

* [x] 用 `create-next-app --ts --tailwind --app` 新建仓库 `speechmeme-org`
* [x] 安装依赖：`fabric`、`clsx`（可选：`framer-motion`）
* [x] 配置 `tailwind.config.ts` 与 `postcss.config.js`
* [x] `src/app/globals.css`：引入字体（Inter/Noto Sans），设置暗色基调
* [x] `src/app/layout.tsx`：全局框架（`<html lang="en">`、主题容器、Header/Footer 占位）
* [x] `src/app/page.tsx`：首页骨架（Hero H1 + 编辑器容器 + SEO 区占位）
* [x] `src/components/ui/Header.tsx`：Logo + 导航（Gallery / About / GitHub）
* [x] `src/components/ui/Footer.tsx`：版权 & 免责声明（仅无文字作品可展示）
* [ ] 首次部署到 Vercel（预览域名可访问）

  * 🧭 **指引**：

    1. GitHub 连接 Vercel → Import Project；
    2. Framework 选 Next.js，Build 命令默认 `next build`，Output 自动；
    3. 打开 **Environment Variables**（暂时无必填）；
    4. 打开 **Automatically Expose System Environment Variables**（默认即可）；
    5. 设置 **Production Branch**（如 `main`）。
  * ✅ **验收**：访问预览 URL 首屏可渲染（确认 H1/页脚均出现），构建日志无 error/warn（少量 warn 可暂忽略）。

---

# 🧱 M1 画布基座（Fabric 初始化 + 图片导入）

* [x] 新建 `src/lib/fabric/canvas.ts`：`initCanvas(ref)`（尺寸、dpr、preserveObjectStacking）

  * 🧭 **指引**：

    ```ts
    import { fabric } from 'fabric';
    export function initCanvas(el: HTMLCanvasElement, w=800, h=600) {
      const dpr = window.devicePixelRatio || 1;
      // 逻辑像素尺寸
      el.width = w * dpr; el.height = h * dpr;
      el.style.width = `${w}px`; el.style.height = `${h}px`;
      const canvas = new fabric.Canvas(el, {
        backgroundColor: '#1E1E2F',
        preserveObjectStacking: true,  // 允许层级正确
        selection: true,
      });
      // DPR 缩放，保证清晰度
      canvas.setViewportTransform([dpr,0,0,dpr,0,0]);
      return { canvas, dpr, width: w, height: h };
    }
    ```
  * ⚠️ **易错**：忘记 DPR 处理会导致导出/渲染模糊；忘记 `preserveObjectStacking` 会出现选中层级错乱。
  * ✅ **验收**：空画布清晰、不糊；拖进对象后 z-index 正常。

* [x] 新建 `src/components/editor/MemeEditor.tsx`：三栏布局（左栏/画布/底部操作条占位）

  * 🧭 **指引**：使用 CSS Grid 或 Flex。建议固定左栏 `w-60`，中间自适应，底部操作条 `sticky bottom-0`。
  * ⚠️ **易错**：把底部操作条放在画布上层但让点击事件不穿透（给工具条 `pointer-events:auto`，画布容器 `relative`）。

* [x] 新建 `src/components/editor/ImageDropzone.tsx`：拖拽/点击上传；类型/大小校验与错误提示

  * 🧭 **指引**：

    * `<input type="file" accept="image/png,image/jpeg,image/webp" />` + 拖拽区域 `onDrop`。
    * 统一用 `URL.createObjectURL(file)` 生成预览 URL。
    * 大小阈值建议 `<= 10MB`，超过给出 Toast。
  * ⚠️ **易错**：

    * 仅前端 accept 不够，**运行时仍需校验** `file.type`；
    * 忘记 `URL.revokeObjectURL()` 会泄露内存。

* [x] 新建 `src/lib/fabric/image.ts`：背景图加载与适配（最长边≤容器 80%，等比缩放）

  * 🧭 **指引**：

    ```ts
    import { fabric } from 'fabric';
    export function addBackground(canvas: fabric.Canvas, url: string, maxW: number, maxH: number) {
      return new Promise<void>((resolve) => {
        fabric.Image.fromURL(url, (img) => {
          const { width: iw, height: ih } = img;
          const scale = Math.min((maxW*0.8)/iw, (maxH*0.8)/ih, 1);
          img.set({ left: (maxW - iw*scale)/2, top: (maxH - ih*scale)/2, selectable: false });
          img.scale(scale);
          // 建议作为“背景层”放到底部
          canvas.add(img); img.sendToBack();
          canvas.renderAll(); resolve();
        }, { crossOrigin: 'anonymous' });
      });
    }
    ```
  * ⚠️ **易错**：

    * 直接设置 `canvas.setBackgroundImage` 会影响导出、层级控制；**建议当作普通 Image 对象并 sendToBack**。
    * 忽略跨域参数会导致 Safari 导出报错（污染画布）。

* [x] 新建 `src/components/editor/Toolbar.tsx`：Tabs 外壳（Bubble / Text / Export）

  * 🧭 **指引**：受控组件，当前 Tab 存在上层状态（`useState<'bubble'|'text'|'export'>`）。
  * ⚠️ **易错**：切换 Tab 时不要重建画布实例。

* [x] 处理窗口 resize：画布自适应不变形

  * 🧭 **指引**：记录“逻辑画布宽高”，**仅缩放容器与 viewportTransform**，**不要改对象绝对尺寸**：

    ```ts
    function resizeCanvas(canvas, containerW, containerH, baseW, baseH, dpr){
      const scale = Math.min(containerW/baseW, containerH/baseH);
      canvas.setViewportTransform([scale*dpr,0,0,scale*dpr,0,0]);
      canvas.requestRenderAll();
    }
    ```
  * ⚠️ **易错**：直接 `canvas.setWidth/Height` 会破坏布局与清晰度。

* [x] 限定可上传格式：PNG / JPG / WEBP；禁止 GIF / SVG / HEIC / AVIF / BMP

  * 🧭 **指引**：白名单 `['image/png','image/jpeg','image/webp']`。超出给出 toast：“Only PNG/JPG/WebP are supported.”

* [x] `accept` 属性与 MIME 校验双重防护（input + runtime 检查）

  * 🧭 **指引**：`accept` 只能约束选择器，不代表真实类型；**务必**在 `onChange/onDrop` 再校验 `file.type`。

✅ **M1 画布基座阶段已完成**（2025-01-17）- 所有核心功能已实现并通过代码检查验收

---

# 💬 M2 气泡 & 文字（样式/尾巴/透明 + 绑定）

* [x] 在 `public/bubbles/` 放入 SVG：rounded/rectangle/bruh ×（left/center/right）

  * 🧭 **指引**：导出前统一视窗（viewBox），留出内边距（避免文字紧贴边缘）。同一宽高方便缩放。

* [x] 新建 `src/lib/fabric/bubble.ts`：`addBubble(style, tail, transparent)`

  * 🧭 **指引**：

    ```ts
    import { fabric } from 'fabric';
    export function addBubble(canvas: fabric.Canvas, path: string, transparent=false) {
      fabric.Image.fromURL(path, (img) => {
        img.set({
          left: 100, top: 100, selectable: true, cornerStyle: 'circle',
          opacity: 1, // 用透明底的 SVG 达到透明效果
        });
        if (transparent) img.set('opacity', 0.85); // 或换用透明版素材
        canvas.add(img); canvas.setActiveObject(img);
      }, { crossOrigin: 'anonymous' });
    }
    ```
  * ⚠️ **易错**：直接改 fill 颜色对位图 SVG 无效；推荐准备“透明/不透明”两个素材版本或使用可编辑的 SVG Path（复杂度高）。

* [x] 新建 `src/components/editor/BubblePanel.tsx`：样式选择、尾巴方向、透明开关（点击即添加）

  * 🧭 **指引**：用枚举映射到 `/public/bubbles/{style}-{tail}.svg`，点击后调用 `addBubble()`。
  * ✅ **验收**：点击即在画布出现并可拖拽/缩放。

* [x] 新建 `src/lib/fabric/text.ts`：`addTextbox()`（`fabric.Textbox` 多行、自动换行、对齐、字符上限≤120）

  * 🧭 **指引**：

    ```ts
    export function addTextbox(canvas: fabric.Canvas, text='Type here...') {
      const tb = new fabric.Textbox(text, {
        left: 140, top: 140, width: 220,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 24, lineHeight: 1.2, fill: '#000',
        editable: true, textAlign: 'left',
      });
      canvas.add(tb); canvas.setActiveObject(tb);
    }
    ```
  * ⚠️ **易错**：

    * Textbox 需要合理 `width` 才能自动换行；
    * 长文溢出：输入时截断（监听 `changed` 事件，超 120 显示提示并回退）。

* [x] 新建 `src/components/editor/TextPanel.tsx`：字体/字号/颜色（精简 2–3 选项）

  * 🧭 **指引**：只在 **选中对象是 Textbox** 时显示控件；对 `activeObject.set({fontFamily, fontSize, fill})` 后 `canvas.requestRenderAll()`。

* [x] 新建 `src/lib/fabric/bind.ts`：`group/ungroup`（气泡与文字联动移动/缩放）

  * 🧭 **指引**：

    ```ts
    export function groupBubbleText(canvas: fabric.Canvas, bubble: fabric.Object, text: fabric.Textbox) {
      const group = new fabric.Group([bubble, text], { left: bubble.left, top: bubble.top });
      canvas.remove(bubble); canvas.remove(text); canvas.add(group); canvas.setActiveObject(group);
    }
    export function ungroup(canvas: fabric.Canvas, group: fabric.Group) {
      const items = group._objects; group._restoreObjectsState(); canvas.remove(group);
      items.forEach(it => canvas.add(it)); canvas.requestRenderAll();
    }
    ```
  * ⚠️ **易错**：

    * Group 后对子元素直接 `set()` 有时不生效，优先对 **group** 做 transform；
    * 注意 `originX/originY` 一致性（默认 center 更直观）。

* [x] 新建 `src/lib/store/settings.ts`：`localStorage` 持久化（样式/尾巴/透明/字体/字号/颜色）

  * 🧭 **指引**：只存 UI 偏好，不存画布 JSON；加载时填充控件默认值。

* [x] 文本粘贴清洗（去控制字符；超长提示）

  * 🧭 **指引**：`value.replace(/[\u0000-\u001F\u007F]/g,' ').trim()`；超过 120 截断并 toast。

✅ **M2 气泡 & 文字阶段已完成**（2025-01-18）- 所有核心功能已实现并严格按照任务清单要求开发

---

# 🖼️ M3 导出 & 复制（**仅 PNG**）

* [x] 新建 `src/components/editor/BottomActions.tsx`：`[Generate] [Copy] [Download] [Start New]`

  * 🧭 **指引**：根据平台检测显隐 `Copy`，禁用条件：无图片时禁用导出/复制。

* [x] 新建 `src/lib/fabric/export.ts`：**仅 PNG** 导出（`toDataURL({ format:'png', multiplier:2, maxSize:2048 })`）

  * 🧭 **指引**：

    ```ts
    export function exportPNG(canvas: fabric.Canvas, max=2048, multiplier=2){
      const { width, height } = canvas.getDimensions(); // 逻辑尺寸
      const longest = Math.max(width, height);
      const scale = Math.min((max/longest), 1);
      return canvas.toDataURL({ format: 'png', multiplier: multiplier*scale });
    }
    ```
  * ⚠️ **易错**：

    * 忽略 `maxSize` 导致超大图片导出慢/崩；
    * 直接放大对象尺寸而不是用 `multiplier`。

* [x] 新建 `src/lib/fabric/clipboard.ts`：**桌面端**执行 `ClipboardItem('image/png')` 复制；失败降级提示

  * 🧭 **指引**：

    ```ts
    export async function copyPNG(dataUrl: string) {
      if (!('ClipboardItem' in window)) throw new Error('Clipboard not supported');
      const res = await fetch(dataUrl); const blob = await res.blob();
      await navigator.clipboard.write([ new ClipboardItem({ 'image/png': blob }) ]);
    }
    ```
  * ⚠️ **易错**：

    * iOS/Safari/微信内核不支持，**务必**配合特性检测隐藏按钮；
    * fetch dataURL → blob 的步骤不能省。

* [x] 新建 `src/components/ui/Toast.tsx`：成功/失败 3s 自动消失提示

  * 🧭 **指引**：简单 Context 或全局 state；两类：`success` / `error`；超时 `setTimeout` 清理。

* [x] 新建 `src/lib/fabric/undoRedo.ts`：快照（保存/撤销/重做，深度≈10，节流入栈）

  * 🧭 **指引**：

    ```ts
    let stack:string[]=[]; let idx=-1; let timer:any;
    export function save(canvas: fabric.Canvas){ clearTimeout(timer);
      timer=setTimeout(()=>{ stack = stack.slice(0, idx+1);
        stack.push(JSON.stringify(canvas.toJSON())); idx = stack.length-1; }, 300);
    }
    export function undo(canvas:fabric.Canvas){ if (idx>0){ idx--; canvas.loadFromJSON(stack[idx],()=>canvas.renderAll()); } }
    export function redo(canvas:fabric.Canvas){ if (idx<stack.length-1){ idx++; canvas.loadFromJSON(stack[idx],()=>canvas.renderAll()); } }
    ```
  * ⚠️ **易错**：在拖拽 move 事件频繁入栈会卡，**务必节流**。

* [x] `Start New` 清空画布与状态（带确认）

  * 🧭 **指引**：`canvas.clear()` 后重加背景色；清空本地设置（或仅清空对象保留设置）。

✅ **M3 导出 & 复制阶段已完成**（2025-01-18）- 所有核心功能已实现并严格按照任务清单要求开发

---

# 🔍 M4 SEO & Gallery（静态可抓取）

* [ ] 新建 `src/app/(seo)/SeoSections.tsx`：

  * [ ] Features（H2 + 列表）
  * [ ] How It Works（H2 + 步骤 H3）
  * [ ] Example Gallery（H2 + 6–12 张缩略图）
  * [ ] FAQ（H2 + 问题 H3）
  * [ ] About（H2 + 简介）

  - 🧭 **指引**：所有文本 **SSR 输出**；严格按 H1-H3 层级（H1 仅首页顶部）。图片补 `alt` 与 `loading="lazy"`。

* [ ] 新建 `src/app/(seo)/FaqJsonLd.tsx`：注入 FAQ JSON-LD

  * 🧭 **指引**：

    ```tsx
    export default function FaqJsonLd(){
      const json = {
        "@context":"https://schema.org",
        "@type":"FAQPage",
        "mainEntity":[
          {"@type":"Question","name":"Can I copy images on mobile?","acceptedAnswer":{"@type":"Answer","text":"Mobile browsers don't allow copying PNG to clipboard; use Download instead."}}
        ]
      };
      return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(json)}} />;
    }
    ```

* [ ] `src/app/page.tsx`：配置 `metadata`（title/description/OG/Twitter）

  * 🧭 **指引**：

    ```ts
    export const metadata = {
      title: "Speech Meme Generator – Add Speech Bubbles to Images (PNG)",
      description: "Create speech bubble memes online. Add bubbles and text, export PNG, copy on desktop.",
      openGraph: { images: ['/og.png'] }, twitter: { card: 'summary_large_image' }
    };
    ```

* [ ] 新建 `src/app/sitemap.ts`：输出 `/` 与 `/gallery` 站点地图

  * 🧭 **指引**：返回数组 `[{ url: 'https://domain/', lastModified: new Date() }, ...]`。

* [ ] 新建 `src/app/robots.txt`：允许核心页面被索引

  * 🧭 **指引**：`User-agent: *` / `Allow: /` / `Sitemap: https://domain/sitemap.xml`。

* [ ] 新建 `src/app/gallery/page.tsx`：静态示例网格（仅无文字图，返回入口明显）

  * 🧭 **指引**：网格 `grid-cols-2 md:grid-cols-3`，卡片点击放大可后做；卡片底部标注 “Text-free preview only”。

* [ ] 在 `public/gallery/` 放示例图片并补充 `alt` 文案

  * 🧭 **指引**：alt 包含关键词（speech bubble meme、funny cat, etc.），避免堆砌。

---

# 🧽 M5 打磨 & RC（容错/动效/a11y/埋点）

* [ ] 新建 `src/lib/compat/featureDetection.ts`：平台检测（移动端隐藏 Copy；Safari/微信降级为 Download）

  * 🧭 **指引**：

    ```ts
    export const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    export const canClipboardPNG = !!(navigator.clipboard && 'ClipboardItem' in window && !isMobile);
    ```
  * ⚠️ **易错**：只用 UA 不够严谨；**两步**：UA + API 能力双检测。

* [ ] 新建 `src/components/ui/LoadingBubble.tsx`：💬 漂浮加载动效（上传/导出时显示）

  * 🧭 **指引**：避免全屏遮罩拦截画布事件；放在画布容器右上角小型指示即可。

* [ ] 新建 `src/lib/a11y/aria.ts`：按钮 `aria-label`；键盘：`Esc` 退出编辑、`Del` 删除选中对象

  * 🧭 **指引**：

    ```ts
    window.addEventListener('keydown',(e)=>{
      const obj = canvas.getActiveObject();
      if(e.key==='Escape' && obj){ obj.discard(); canvas.requestRenderAll(); }
      if(e.key==='Delete' && obj){ canvas.remove(obj); canvas.requestRenderAll(); }
    });
    ```

* [ ] 新建 `src/lib/metrics/events.ts`：轻量埋点（pv、generate、copy、download）

  * 🧭 **指引**：先用 `console.info('[event]', name, payload)`；将来再接入真实 SDK。

* [ ] 完成 README：启动/构建/限制（仅 PNG；Copy 仅桌面端）

  * 🧭 **指引**：写明兼容策略、受限场景（iOS/微信无复制），减少误报 Bug。

* [ ] 浏览器与设备自测：

  * [ ] 桌面：Chrome / Edge / Firefox / Safari
  * [ ] 移动：iOS Safari / Android Chrome（Copy 隐藏、Download 可用）
  * [ ] 大图与极端长宽比、透明图

  - 🧭 **指引**：准备 3 组测试素材：大分辨率（3000px+）、超宽比（16:5）、透明 PNG。

* [ ] 打 RC tag 并部署生产域名

  * 🧭 **指引**：Git 打 `v0.9.0-rc` tag；Vercel 设定 Production 域名；保留 Preview 环境用于回归。

---

## 🎯 验收关键点（勾选完成就等于 MVP ready）

* [ ] 进入首页 30 秒内能完成：上传 → 加气泡 → 输入文字 → **导出 PNG** → **（桌面）复制到 Discord 粘贴成功**

  * 🧭 **提示**：桌面必须可粘贴为**图片**而非链接；若失败，打印剪贴板能力检测结果。
* [ ] 移动端无 Copy 按钮，仅 Download，有清晰提示
* [ ] SEO 文本区 SSR 输出（H1–H3 结构正确），FAQ JSON-LD 通过测试
* [ ] /gallery 可索引，图片懒加载，返回编辑器明显
* [ ] 无 GIF/JPG/WebP 任意入口或代码分支（代码层面搜关键词确认）

---


## UI/UX Refactor P0 — Core Editor (2025-11-19)

- [x] 替换互斥折叠为 Tabs（Bubble/Text）
  - 新增 `src/components/ui/Tabs.tsx`
  - 改造 `src/components/editor/Toolbar.tsx`
  - 验收：Tab 切换不丢失状态；当前 Tab 有底部指示条

- [x] 修饰符交互（复选框→开关 Switch）并保留互斥逻辑
  - 新增 `src/components/ui/Switch.tsx`
  - 改造 `src/components/editor/BubblePanel.tsx`
  - 规则：`Bottom` 与 `Top & Bottom` 互斥；`Transparent` 仅调整透明度 0.85

- [x] 样式预览卡片交互反馈（Bubble/Text）
  - 选中：3px 强调边框 + 右上角 ✓ 图标
  - Hover：轻微放大 + 阴影
  - 文件：`src/components/editor/BubblePanel.tsx`, `src/components/editor/TextPanel.tsx`

- [x] 主操作按钮层级与可见性
  - Download 维持主按钮；Copy 使用 outline 次级样式
  - 未上传时隐藏 Create Another
  - 文件：`BubblePanel.tsx`, `TextPanel.tsx`, 样式于 `src/app/globals.css`

- [x] 预览空状态基础优化
  - 上传区边框增强 + 微网格背景
  - 图标更贴合场景（MessageCircle）
  - 文件：`src/app/globals.css`, `src/components/editor/ImageDropzone.tsx`

后续计划（待执行）
- [x] P1 移动端布局与 A11Y（基础版）
  - 预览 sticky；3/2/2 栅格与 ≥44px 触摸目标（按钮已 ≥44px；Switch 高度 40px）
  - 卡片/Tab/Switch 增加 ARIA 语义（radiogroup/radio、switch、tablist）
- [x] P1 状态反馈完善（基础版）
  - 上传处理中提示（Dropzone 文案/态）；复制成功按钮短暂显示 “Copied!”
- [ ] P2 撤销/重做按钮与快捷键提示
  - 工具条显示 Undo/Redo；桌面快捷键提示入口
- [ ] P2 设计系统变量巩固
  - 强调色与阴影层级 token 化，贯穿组件
