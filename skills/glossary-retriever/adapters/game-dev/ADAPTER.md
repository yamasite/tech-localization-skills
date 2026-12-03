# Adapter: Game Development（Unity / Unreal / 3D Assets）

## 1. Metadata

- id: `game-dev`
- name: Game Development（游戏开发 / 3D 资产 / 引擎）
- version: v0.1
- scope: 覆盖主流游戏引擎（Unity、Unreal、Godot）、3D 资产与管线（建模 / 拓扑 / UV / 贴图 / 材质 / 骨骼 / 动画 / LOD）、渲染管线、物理、AI、帧预算、构建与发行。**不覆盖** AR/VR 硬件与 XR 运行时（走 `arvr`）、音视频编码（走 `multimedia`）、服务端架构（走 `devops-infra`）。

## 2. Detection

- **Strong signals**：`Unity` / `Unreal` / `UE4` / `UE5` / `Godot` / `CryEngine` / `Blueprint` / `C#` + `MonoBehaviour` / `GameObject` / `Prefab` / `ScriptableObject` / `Lumen` / `Nanite` / `Niagara` / `ShaderGraph` / `URP` / `HDRP` / `Built-in Render Pipeline` / `glTF` / `USD` / `FBX` / `OBJ` / `PBR` / `metalness` / `roughness` / `normal map` / `tangent space` / `UV unwrap` / `retopology` / `rigging` / `skinning` / `mocap` / `LOD` / `draw call` / `GPU instancing` / `skeletal mesh` / `static mesh` / `morph target` / `blendshape`。
- **Weak signals**：`asset` / `texture` / `material` / `mesh` / `shader` / `vertex` / `polygon` / `skeleton` / `bone` / `animation` / `rig` / `ragdoll` / `collider` / `rigidbody` / `raycast` / `navmesh` / `tick` / `frame` / `viewport` / `scene` / `level` / `actor` / `component`。
- **Anti-signals**：`actor`（Akka / actor model 并发模型，该走 `devops-infra`/`developer-tools`）、`scene`（UI 场景，Web 场景）、`material`（原材料）、`asset`（财务资产）、`frame`（视频帧，走 `multimedia`；栈帧）、`skin`（UI 皮肤主题）、`level`（日志级别）。

## 3. Translation Policy

- **保留英文**：`Unity / Unreal / UE4 / UE5 / Godot / Blueprint / Lumen / Nanite / Niagara / URP / HDRP / glTF / USD / FBX / OBJ / PBR / LOD / HLSL / GLSL / MSL` 不翻译。
- **中文习惯**：
  - `asset` → "资产"（游戏资产，不要译"素材"——素材偏媒体中性词；避免财务歧义用上下文）。
  - `mesh` → "网格"。
  - `static mesh` → "静态网格"；`skeletal mesh` → "骨骼网格"。
  - `material` → "材质"（引擎中的渲染材质，不是"材料"）。
  - `shader` → "着色器"。
  - `texture` → "纹理"；`normal map` → "法线贴图"；`roughness map` → "粗糙度贴图"；`metalness` → "金属度"。
  - `PBR` → "基于物理的渲染（PBR）"。
  - `UV unwrap` → "UV 展开"；`retopology` → "重拓扑"。
  - `rig` / `rigging` → "骨骼绑定"；`skinning` → "蒙皮"。
  - `mocap` → "动作捕捉"。
  - `blendshape` / `morph target` → "形变目标 / 混合变形"。
  - `LOD` → "LOD / 细节层级"（首次出现可给中文）。
  - `draw call` → "绘制调用 / Draw Call"（两种都可，行业常保留英文）。
  - `GPU instancing` → "GPU 实例化"。
  - `ragdoll` → "布娃娃（物理）"或保留 ragdoll。
  - `collider` → "碰撞体"；`rigidbody` → "刚体"。
  - `raycast` → "射线检测"。
  - `navmesh` → "导航网格"。
  - `tick` → "Tick / 每帧更新"；Unity 的 `Update` / Unreal 的 `Tick` 保留原词。
  - `actor` → 在 Unreal 语境保留英文"Actor"（引擎专名），不要译"角色"（`character` 才是角色）。
  - `scene` → "场景"；`level` → "关卡"（Unreal）或"场景"（Unity 语境也可）。
  - `prefab` → "预制件"（Unity）；Unreal 的等价物是 `Blueprint class` / `Actor blueprint`，不要混译。
  - `blueprint` → "蓝图"（Unreal 可视化脚本）。
- **禁用译法**：
  - 不要把 Unreal 的 `Actor` 译成"演员"或"角色"。
  - 不要把 `material` 译成"材料"。
  - 不要把 `mesh` 译成"网眼"。
  - 不要把 `shader` 译成"阴影器"。
- **厂商写法**：`Unity`（首字母大写）、`Unreal Engine`（或 UE5）、`Blueprint`（大写 B）、`C#`（不要写 "C Sharp" / "C井"）。

## 4. Clarification

- `actor`：Unreal Actor？actor model 并发（Akka / Erlang）？演员 / 艺人？
- `scene`：Unity/UE 场景？Web / UI 场景？
- `material`：引擎材质？物理材料？
- `asset`：游戏资产？财务资产？
- `animation`：Animator / Animation Clip？CSS 动画？UI 动效？
- `shader`：GPU shader？照片滤镜？
- `rig`：3D 骨骼绑定？CI runner？钻井平台？
- `level`：游戏关卡？日志级别？权限级别？
- `frame`：Tick 帧？视频帧（走 multimedia）？栈帧？

## 5. Output Notes

- Type 枚举：
  `engine / asset-format / asset-type / rendering / pipeline-stage / shading / animation / physics / ai-nav / scripting / performance / tooling / other`
- Confidence：命中引擎官方文档（docs.unity3d.com / dev.epicgames.com / docs.godotengine.org）或格式规范（Khronos glTF / Pixar USD）`high`；社区 wiki / YouTube 教程 `medium`。
- Note 建议挂官方文档链接 + 引擎名标识（Unity vs Unreal vs Godot）。

## 6. Sources（权威来源）

- Unity Manual（中文）：https://docs.unity3d.com/cn/current/Manual/
- Unity Scripting API：https://docs.unity3d.com/ScriptReference/
- Unreal Engine Docs：https://dev.epicgames.com/documentation/en-us/unreal-engine/
- Unreal 中文学习：https://dev.epicgames.com/documentation/zh-cn/unreal-engine/
- Godot Docs（中文）：https://docs.godotengine.org/zh_CN/stable/
- Khronos glTF：https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- OpenUSD（Pixar）：https://openusd.org/release/
- Steamworks Docs：https://partner.steamgames.com/doc/home
- 图形学经典教材（仅参考）：Real-Time Rendering https://www.realtimerendering.com/
