# AR/VR 术语表（MVP）

说明：
- 这是 MVP 内置表，用于快速命中与对齐“常见、相对稳定”的行业写法。
- JA/KO 很多场景更常用英文借词（或借词+括注），因此这里优先给“常见写法”，不强行硬译。
- 如果你的团队已有内部术语规范，应以内部规范为准。

表字段：
- `EN/JA/KO` 可为空；为空时表示更推荐保留英文并在 Notes 解释。
- 本表的“平台特定术语”条目会在中文解释里附上来源链接（官方文档/标准），方便进一步核验。

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|---|---|---|---|---|
| AR | augmented reality (AR) | 拡張現実 (AR) | 증강 현실(AR) | 在真实世界叠加虚拟信息的显示/交互。 |
| VR | virtual reality (VR) | 仮想現実 (VR) | 가상 현실(VR) | 完全沉浸式虚拟环境体验。 |
| MR | mixed reality (MR) | 複合現実 (MR) | 혼합 현실(MR) | 虚实融合、可与现实空间交互的体验。 |
| XR | extended reality (XR) | XR | 확장 현실(XR) | AR/VR/MR 的统称。 |
| HMD | head-mounted display (HMD) | HMD / ヘッドマウントディスプレイ | HMD / 헤드 마운트 디스플레이 | 头戴式显示设备。 |
| FOV | field of view (FOV) | 視野角 (FOV) | 시야각(FOV) | 视场角，影响“视野开阔感”。 |
| IPD | interpupillary distance (IPD) | 瞳孔間距離 (IPD) | 동공간 거리(IPD) | 瞳距，关系到清晰度与舒适度。 |
| 3DoF | 3 degrees of freedom (3DoF) | 3自由度 (3DoF) | 3자유도(3DoF) | 仅旋转追踪（不含位置移动）。 |
| 6DoF | 6 degrees of freedom (6DoF) | 6自由度 (6DoF) | 6자유도(6DoF) | 旋转+位置追踪（可前后左右上下移动）。 |
| passthrough | passthrough | パススルー | 패스스루 | 透视模式：用摄像头画面看到现实。 |
| inside-out tracking | inside-out tracking | インサイドアウトトラッキング | 인사이드 아웃 트래킹 | 设备用自身传感器/摄像头追踪位姿。 |
| outside-in tracking | outside-in tracking | アウトサイドイントラッキング | 아웃사이드 인 트래킹 | 依赖外部基站/摄像头追踪设备。 |
| positional tracking | positional tracking | 位置トラッキング | 위치 트래킹 | 位置追踪能力（是否能移动）。 |
| head tracking | head tracking | ヘッドトラッキング | 헤드 트래킹 | 头部位姿追踪。 |
| hand tracking | hand tracking | ハンドトラッキング | 핸드 트래킹 | 手部追踪（免手柄或辅助手势）。 |
| eye tracking | eye tracking | アイトラッキング | 아이 트래킹 | 眼动追踪（注视点/交互/渲染优化）。 |
| SLAM | SLAM (simultaneous localization and mapping) | SLAM | SLAM | 同时定位与建图（常见于 inside-out）。 |
| foveated rendering | foveated rendering | フォビエートレンダリング | 포비에이티드 렌더링 | 注视点渲染：把算力集中在视线中心。 |
| latency | latency | レイテンシ | 지연(레이턴시) | 延迟，过高会影响操控与舒适度。 |
| FPS | frames per second (FPS) | FPS | FPS | 帧率，影响流畅与眩晕。 |
| motion sickness | motion sickness | VR酔い | VR 멀미 | 晕动症/VR 眩晕。 |
| reprojection | reprojection | リプロジェクション | 리프로젝션 | 用算法补帧/修正画面以减轻卡顿。 |
| timewarp | timewarp | タイムワープ | 타임워프 | 常见的姿态补偿/重投影相关技术名。 |
| (guardian) boundary | boundary / guardian | ガーディアン / 境界 | 가디언/경계 | 安全边界提示，防止撞墙/越界。 |
| chaperone | chaperone | シャペロン | 샤페론 | SteamVR 等体系中的安全边界/提示。 |
| locomotion | locomotion | ロコモーション | 로코모션 | 移动方式（传送、平移等）。 |
| teleport locomotion | teleport locomotion | テレポート移動 | 텔레포트 이동 | “传送式移动”，常用于减眩晕。 |
| room-scale | room-scale | ルームスケール | 룸스케일 | 在房间范围内走动的体验形态。 |
| controller | controller | コントローラー | 컨트롤러 | 手柄控制器。 |
| haptics | haptics | ハプティクス | 햅틱 | 触觉反馈。 |
| refresh rate | refresh rate | リフレッシュレート | 주사율 | 刷新率（Hz）。 |
| stereoscopic | stereoscopic | 立体視 | 스테레오스코픽 | 双眼立体显示。 |

## 平台/标准常见术语补充（Google XR / Apple visionOS / WebXR / Meta）

| Term | EN | JA | KO | ZH Note |
|---|---|---|---|---|
| pose | pose | ポーズ | 포즈 | 位姿（位置+朝向）。ARCore 在“motion tracking”里用 pose 表示相机相对世界的姿态：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| feature points | feature points | 特徴点 | 특징점 | 特征点：用于追踪与识别平面等：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| plane detection | plane detection | 平面検出 | 평면 감지 | 平面检测：识别水平/垂直平面用于放置内容；ARKit in visionOS 与 ARCore 都有该能力：https://developer.apple.com/documentation/arkit/arkit-in-visionos / https://developers.google.cn/ar/develop/fundamentals?hl=en |
| hit test / hit testing | hit test | ヒットテスト | 히트 테스트 | 从屏幕点投射射线，求与现实几何的交点，用于放置/交互：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| anchor | anchor | アンカー | 앵커 | 锚点：把虚拟内容“固定”到现实中的某个位置/对象上（位置可能会被系统持续修正）：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| trackable | trackable | トラッカブル | 트래커블 | 可追踪对象：如平面、点等，系统会随时间更新它们：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| light estimation | light estimation | 光推定 | 조명 추정 | 光照估计：用环境光信息让虚拟物体更融入：https://developers.google.cn/ar/develop/fundamentals?hl=en / https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| depth map | depth map | 深度マップ | 깊이 맵 | 深度图：每像素到表面的距离估计，用于遮挡/碰撞等：https://developers.google.cn/ar/develop/fundamentals?hl=en |
| point cloud | point cloud | 点群 | 포인트 클라우드 | 点云：系统观测到的一组 3D 点（如 ARCore 的 PointCloud）：https://developers.google.cn/ar/reference/java/com/google/ar/core/package-summary |
| Cloud Anchors | Cloud Anchors | クラウドアンカー | 클라우드 앵커 | 跨设备共享/解析的锚点（ARCore）：https://developers.google.cn/ar/reference/java/com/google/ar/core/package-summary |
| VPS | VPS (Visual Positioning Service) | VPS | VPS | 视觉定位服务：用于地理空间定位能力（ARCore 相关类含 VpsAvailability）：https://developers.google.cn/ar/reference/java/com/google/ar/core/package-summary |
| GeospatialPose | GeospatialPose | GeospatialPose | GeospatialPose | 地理空间位姿（ARCore GeospatialPose）：https://developers.google.cn/ar/reference/java/com/google/ar/core/package-summary |
| scene reconstruction | scene reconstruction | シーン再構築 | 씬 재구성 | 把周围环境重建成 mesh/几何，用于碰撞/遮挡等（ARKit in visionOS）：https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| mesh | mesh | メッシュ | 메시 | 网格：环境或物体的多边形表示（ARCore Mesh / ARKit scene reconstruction mesh）：https://developers.google.cn/ar/reference/java/com/google/ar/core/package-summary / https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| classification | classification | 分類 | 분류 | 对重建出来的面/物体做语义分类（如墙/地/家具等）：https://msc-kobol-public-prod.apple.com/documentation/visionos/incorporating-real-world-surroundings-in-an-immersive-experience |
| room anchor | room anchor | ルームアンカー | 룸 앵커 | “房间级”锚点，用于按房间组织体验（ARKit in visionOS 提到 room tracking/room anchors）：https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| world tracking | world tracking | ワールドトラッキング | 월드 트래킹 | 在世界坐标系下追踪设备位姿，用于 world anchors（ARKit in visionOS）：https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| world anchor | world anchor | ワールドアンカー | 월드 앵커 | 绑定到世界空间中的锚点（ARKit in visionOS）：https://developer.apple.com/documentation/arkit/arkit-in-visionos |
| ImmersiveSpace | ImmersiveSpace | ImmersiveSpace | ImmersiveSpace | visionOS 的沉浸式场景类型（SwiftUI scene type）：https://developer.apple.com/documentation/visionos?language=_6 |
| RealityKit | RealityKit | RealityKit | RealityKit | Apple 3D/AR 框架，用于渲染与模拟：https://developer.apple.com/documentation/realitykit?language=swift |
| RealityView | RealityView | RealityView | RealityView | SwiftUI 中用于展示 RealityKit 内容的视图类型：https://developer.apple.com/documentation/visionos?language=_6 |
| Reality Composer Pro | Reality Composer Pro | Reality Composer Pro | Reality Composer Pro | visionOS 的场景/资源制作工具：https://developer.apple.com/documentation/visionos?language=_6 |
| WebXR | WebXR Device API | WebXR | WebXR | Web 端 XR 标准 API：https://www.w3.org/TR/webxr/ |
| immersive-ar | immersive-ar | immersive-ar | immersive-ar | WebXR 会话模式：沉浸式 AR：https://www.w3.org/TR/webxr/ |
| immersive-vr | immersive-vr | immersive-vr | immersive-vr | WebXR 会话模式：沉浸式 VR：https://www.w3.org/TR/webxr/ |
| XRReferenceSpace | XRReferenceSpace | XRReferenceSpace | XRReferenceSpace | WebXR 的参考空间（坐标系）对象：https://www.w3.org/TR/webxr/ |
| bounded-floor | bounded-floor | bounded-floor | bounded-floor | WebXR 参考空间类型之一：有边界的地面空间：https://immersive-web.github.io/webxr/spatial-tracking-explainer.html |
| Meta Spatial SDK | Meta Spatial SDK | Meta Spatial SDK | Meta Spatial SDK | Meta 的空间计算 SDK（官方 samples 与说明）：https://github.com/meta-quest/Meta-Spatial-SDK-Samples |
