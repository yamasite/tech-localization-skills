# Frontend Web 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| React | React | React | React | Meta 开源的声明式 UI 库。 |
| Vue | Vue.js | Vue | Vue | 基于响应式的渐进式前端框架。 |
| Svelte | Svelte | Svelte | Svelte | 编译期生成原生 DOM 操作的框架。 |
| Solid | SolidJS / Solid | SolidJS | Solid | 细粒度响应式的类 React 框架。 |
| Angular | Angular | Angular | Angular | Google 主导的企业级前端框架。 |
| Next.js | Next.js | Next.js | Next.js | React 的全栈元框架；小写 `.js`。 |
| Nuxt | Nuxt | Nuxt | Nuxt | Vue 的全栈元框架。 |
| Remix | Remix | Remix | Remix | 以 Web 标准为核心的全栈 React 框架。 |
| Astro | Astro | Astro | Astro | 内容优先的多岛屿架构元框架。 |
| 组件 | component | コンポーネント | 컴포넌트 | UI 的可复用单元。 |
| 属性 | props | props / プロップス | props / 프롭스 | 从父组件传入子组件的只读数据；行业多保留英文 props。 |
| 状态 | state | ステート | 상태 | 组件内部可变数据。 |
| 上下文 | Context | コンテキスト | 컨텍스트 | React/Vue 跨层级传值机制。 |
| 引用 | ref | ref | ref | 访问 DOM 节点或子组件实例；行业多保留 ref。 |
| 插槽 | slot | スロット | 슬롯 | Vue/Web Components 内容分发机制。 |
| 指令 | directive | ディレクティブ | 디렉티브 | Vue/Angular 在模板上的 `v-*` / `*ngIf`。 |
| JSX | JSX | JSX | JSX | JavaScript 的 XML-like 语法扩展。 |
| Hook | hook | フック | 훅 | React 在函数组件中复用状态逻辑的 API；保留英文。 |
| useState | useState | useState | useState | React 状态 Hook。 |
| useEffect | useEffect | useEffect | useEffect | React 副作用 Hook。 |
| 副作用 | side effect | 副作用 | 부작용 | 在渲染以外影响外部的行为（请求、订阅等）。 |
| 响应式 | reactivity | リアクティビティ | 반응성 | 状态变化自动驱动 UI 更新的机制。 |
| 信号 | signal | シグナル | 시그널 | 细粒度响应式原子（Solid / Angular 18+）。 |
| 计算属性 | computed | computed / 算出プロパティ | computed / 계산된 속성 | Vue/Angular 的派生值。 |
| 虚拟 DOM | virtual DOM | 仮想DOM | 가상 DOM | 内存中的 DOM 树镜像，用于 diff。 |
| Shadow DOM | Shadow DOM | Shadow DOM | Shadow DOM | Web Components 的封装机制，保留英文。 |
| Web Component | Web Component | Web Component | Web Component | 标准化的可复用自定义元素。 |
| 自定义元素 | custom element | カスタム要素 | 사용자 정의 요소 | `<my-card>` 这类用户定义的 HTML 元素。 |
| SSR | server-side rendering (SSR) | サーバーサイドレンダリング | 서버 사이드 렌더링 | 服务端渲染 HTML 再返回。 |
| SSG | static site generation (SSG) | 静的サイト生成 | 정적 사이트 생성 | 构建期生成 HTML。 |
| ISR | incremental static regeneration (ISR) | ISR | ISR | Next.js：静态页面按需再生。 |
| RSC | React Server Components (RSC) | RSC | RSC | React 服务器组件，在服务端渲染且不打包到客户端。 |
| 服务器组件 | server component | サーバーコンポーネント | 서버 컴포넌트 | 仅在服务端运行的 React 组件。 |
| 客户端组件 | client component | クライアントコンポーネント | 클라이언트 컴포넌트 | 在客户端运行的 React 组件（`"use client"`）。 |
| 水合 | hydration | ハイドレーション | 하이드레이션 | 服务端 HTML 附加上客户端事件/状态的过程；多保留英文 hydration。 |
| Suspense | Suspense | Suspense | Suspense | React 异步数据/组件占位边界；保留英文。 |
| Vite | Vite | Vite | Vite | 基于 ESBuild/Rollup 的现代前端构建工具。 |
| Turbopack | Turbopack | Turbopack | Turbopack | Vercel 的 Rust 实现构建工具（Next.js）。 |
| esbuild | esbuild | esbuild | esbuild | Go 实现的超高速 JS/TS 打包器；小写。 |
| HMR | hot module replacement (HMR) | HMR | HMR | 热模块替换：改代码不刷新页面只替换模块。 |
| Tree-shaking | tree shaking | Tree Shaking / ツリーシェイキング | 트리 셰이킹 | 打包时移除未使用代码；行业多保留英文。 |
| 代码分割 | code splitting | コード分割 | 코드 분할 | 把 bundle 切成多个按需加载块。 |
| 懒加载 | lazy load | 遅延ロード / Lazy Load | 지연 로딩 | 用时才下载/渲染。 |
| 预取 | prefetch | プリフェッチ | 프리페치 | 预先获取可能用到的资源。 |
| 预加载 | preload | プリロード | 프리로드 | 当前页面高优先级资源预先加载。 |
| 路由 | route / router | ルート / ルーター | 라우트 / 라우터 | 前端路由；与 networking 的路由区分。 |
| 打包产物 | bundle | バンドル | 번들 | 构建输出的可部署文件集合。 |
| Tailwind CSS | Tailwind CSS | Tailwind CSS | Tailwind CSS | 原子类工具式 CSS 框架。 |
| shadcn | shadcn / ui | shadcn / ui | shadcn / ui | 基于 Radix + Tailwind 的组件拷贝式 UI 库。 |
| CSS Grid | CSS Grid | CSS Grid | CSS Grid | 二维布局模块。 |
| Flex 布局 | flexbox / flex layout | Flexbox | Flex 레이아웃 | 一维弹性布局。 |
| 容器查询 | container query | コンテナクエリ | 컨테이너 쿼리 | 按容器而非视口大小适配的 CSS 查询。 |
| 级联层 | cascade layer (`@layer`) | カスケードレイヤー | 캐스케이드 레이어 | CSS @layer 显式控制优先级。 |
| 最大内容绘制 | Largest Contentful Paint (LCP) | LCP | LCP | Core Web Vitals：最大可视元素绘制时间。 |
| 累积布局偏移 | Cumulative Layout Shift (CLS) | CLS | CLS | 页面加载过程的布局抖动累积值。 |
| 首次内容绘制 | First Contentful Paint (FCP) | FCP | FCP | 首屏首个 DOM 内容的绘制时间。 |
| 交互到下一帧绘制 | Interaction to Next Paint (INP) | INP | INP | 衡量交互响应性，替代 FID。 |
| 响应式设计 | responsive design | レスポンシブデザイン | 반응형 디자인 | 自适应多尺寸视口的设计。 |
| 断点 | breakpoint | ブレークポイント | 브레이크포인트 | 媒体查询的阈值。 |
| 媒体查询 | media query | メディアクエリ | 미디어 쿼리 | 按设备特性切换样式的 CSS 机制。 |
| Redux | Redux | Redux | Redux | 以不可变状态树 + reducer 的状态管理库。 |
| Zustand | Zustand | Zustand | Zustand | 轻量的 React 状态管理库。 |
| Pinia | Pinia | Pinia | Pinia | Vue 官方推荐的状态管理库。 |
| TanStack Query | TanStack Query | TanStack Query | TanStack Query | 服务端状态缓存与同步库（原 React Query）。 |
| SWR | SWR | SWR | SWR | Vercel 的 stale-while-revalidate 数据请求库。 |
