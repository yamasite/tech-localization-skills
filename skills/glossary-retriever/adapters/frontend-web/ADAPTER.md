# Adapter: Frontend Web（框架 / Web 平台 API / 构建工具）

## 1. Metadata

- id: `frontend-web`
- name: Frontend Web（前端开发 / Web 平台）
- version: v0.1
- scope: 覆盖主流前端框架（React / Vue / Svelte / Solid / Angular / Next.js / Nuxt / Remix / Astro）、Web 平台 API（DOM / Fetch / Streams / Service Worker / Web Components / CSS Grid/Flex / Container Queries）、构建工具（Vite / Turbopack / esbuild / Rollup / webpack）、TypeScript 前端应用。**不覆盖** Node.js 服务端（走 `developer-tools`）、React Native / Flutter 跨端（走 `mobile-native`）、HTTP/CORS 协议层（走 `networking`）。

## 2. Detection

- **Strong signals**：`React` / `Vue` / `Svelte` / `Solid` / `Angular` / `Next.js` / `Nuxt` / `Remix` / `Astro` / `Qwik` / `hook` / `useState` / `useEffect` / `JSX` / `TSX` / `SSR` / `SSG` / `ISR` / `RSC` / `React Server Components` / `hydration` / `suspense` / `server component` / `client component` / `Vite` / `Turbopack` / `esbuild` / `Rollup` / `webpack` / `Tailwind` / `shadcn` / `Radix` / `Vuex` / `Pinia` / `Redux` / `Zustand` / `TanStack Query` / `SWR` / `virtual DOM` / `shadow DOM` / `Web Component` / `custom element` / `CSS Grid` / `flexbox` / `container query` / `cascade layer` / `viewport` / `rem` / `CLS` / `LCP` / `FID` / `INP` / `TTI` / `FCP`。
- **Weak signals**：`component` / `prop` / `state` / `effect` / `context` / `ref` / `slot` / `template` / `directive` / `render` / `mount` / `unmount` / `lifecycle` / `reactivity` / `bundle` / `module` / `tree shaking` / `code splitting` / `lazy load` / `route` / `router` / `form` / `input` / `event` / `listener` / `selector`。
- **Anti-signals**：`component`（硬件组件 / 游戏组件 game-dev）、`state`（状态机一般概念）、`hook`（git hook / 钩子外一般意义）、`mount`（磁盘挂载）、`selector`（数据库 selector / k8s selector）、`route`（网络路由 networking）、`virtual DOM`（不常冲突但要避免与 DOM Objects 语境混淆）、`cascade`（级联故障 observability / 级联删除 databases）。

## 3. Translation Policy

- **保留英文**：`React / Vue / Svelte / Solid / Angular / Next.js / Nuxt / Remix / Astro / Vite / Turbopack / esbuild / Tailwind / shadcn / TypeScript / JavaScript / JSX / TSX / hook / props / SSR / SSG / ISR / RSC / hydration / suspense / DOM / SSR / Web Component` 不翻译。
- **中文习惯**：
  - `component` → "组件"。
  - `props` → "props / 属性"（行业多保留英文）。
  - `state` → "状态"；`state management` → "状态管理"。
  - `effect` → "副作用 / Effect"（React 语境）。
  - `ref` → "ref / 引用"（行业多保留 ref）。
  - `context` → "Context / 上下文"（首次出现给中文）。
  - `slot` → "插槽"（Vue/Web Components）。
  - `directive` → "指令"（Vue/Angular）。
  - `hydration` → "水合 / 注水 / hydration"（行业多保留英文）。
  - `suspense` → "Suspense"，保留英文（是 React 专名）。
  - `virtual DOM` → "虚拟 DOM"。
  - `shadow DOM` → "Shadow DOM"，保留英文。
  - `reactivity` → "响应式 / reactivity"（Vue/Solid 语境）。
  - `reactive` → "响应式"。
  - `server component` / `client component` → "服务器组件 / 客户端组件"（Next.js App Router 语境）。
  - `bundle` → "打包产物 / bundle"；`bundler` → "打包器"。
  - `tree shaking` → "Tree-shaking / 摇树优化"（保留英文更常见）。
  - `code splitting` → "代码分割"。
  - `lazy load` → "懒加载"；`eager load` → "预加载"。
  - `prefetch / preload` → "预取 / 预加载"。
  - `route` → "路由"（前端路由语境，不是 networking 的路由）。
  - `rendering` → "渲染"；`server-side rendering` → "服务端渲染（SSR）"。
  - `static site generation` → "静态生成（SSG）"。
  - `incremental static regeneration` → "增量静态再生（ISR）"。
  - `hot module replacement (HMR)` → "热模块替换（HMR）"；不要译"热重载"（那是 live reload）。
  - `dev server` → "开发服务器"。
  - **Core Web Vitals**：`LCP` → "最大内容绘制"、`CLS` → "累积布局偏移"、`FCP` → "首次内容绘制"、`FID` → "首次输入延迟"、`INP` → "交互到下一帧绘制"（首次出现给中英文）。
  - `CSS Grid` → "CSS 网格布局"（保留 CSS Grid）。
  - `flexbox` → "Flex 弹性布局"。
  - `container query` → "容器查询"。
  - `cascade layer` → "级联层（@layer）"。
- **禁用译法**：
  - 不要把 `hydration` 在水合以外译（不译"湿润"等）。
  - 不要把 `route` 在前端路由语境译成"路径"（那是 path）。
  - 不要把 `suspense` 译成"悬念"。
- **版本号 / 大小写**：`Next.js`（`.js` 小写）、`Vue 3`（空格）、`React 19`、`Vite 5`，保持官方写法。

## 4. Clarification

- `component`：前端组件？硬件组件？游戏引擎组件（game-dev）？
- `state`：React state？状态机？登录态？
- `hook`：React hook？git hook？回调钩子？
- `context`：React Context？HTTP Context？LLM 上下文（prompt-agent-engineering）？
- `route`：前端路由？网络路由（networking）？
- `render`：前端渲染？3D 渲染（game-dev / arvr）？
- `effect`：React Effect？视觉特效？音频效果？
- `bundle`：前端 bundle？iOS Bundle？配送包？

## 5. Output Notes

- Type 枚举：
  `framework / meta-framework / build-tool / state-mgmt / routing / styling / rendering-strategy / web-api / performance-metric / paradigm / other`
- Confidence：命中 MDN / web.dev / 框架官方文档给 `high`；社区博客给 `medium`。

## 6. Sources（权威来源）

- MDN Web Docs（中文）：https://developer.mozilla.org/zh-CN/
- web.dev：https://web.dev/
- React Docs（中文）：https://zh-hans.react.dev/
- Vue.js Docs（中文）：https://cn.vuejs.org/
- Svelte Docs：https://svelte.dev/docs
- Angular Docs：https://angular.dev/
- Next.js Docs：https://nextjs.org/docs
- Nuxt Docs：https://nuxt.com/docs
- Vite Docs（中文）：https://cn.vite.dev/
- W3C CSS / HTML 规范：https://www.w3.org/TR/
- WHATWG HTML 标准：https://html.spec.whatwg.org/
