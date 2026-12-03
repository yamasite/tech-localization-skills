# Game Development 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| Unity | Unity | Unity | Unity | 主流跨平台游戏引擎，脚本语言 C#。 |
| Unreal Engine | Unreal Engine (UE5 / UE4) | Unreal Engine | 언리얼 엔진 | Epic 的 3A 级游戏引擎，核心 C++，可视化脚本 Blueprint。 |
| Godot | Godot | Godot | 고도 | 开源游戏引擎，脚本语言 GDScript / C#。 |
| 蓝图 | Blueprint | Blueprint / ブループリント | 블루프린트 | Unreal 的可视化脚本；不要译"图纸"。 |
| GameObject | GameObject | GameObject | GameObject | Unity 中的场景基本单位。 |
| 预制件 | prefab | プレハブ | 프리팹 | Unity 的可复用对象模板；Unreal 等价物是 Blueprint class。 |
| Actor | Actor | アクター | 액터 | Unreal 中可放入关卡的对象基类，保留英文。 |
| 组件 | component | コンポーネント | 컴포넌트 | 附加到 GameObject / Actor 上提供功能的模块。 |
| ECS | entity component system (ECS) | ECS | ECS | 实体-组件-系统架构；Unity DOTS / Unity ECS / Bevy 等使用。 |
| 关卡 | level | レベル | 레벨 | Unreal 中的场景单元；与 Unity 的 Scene 对应但不完全等价。 |
| 场景 | scene | シーン | 씬 | Unity 中的场景；Unreal 可称 map / level。 |
| 网格 | mesh | メッシュ | 메시 | 3D 几何数据（顶点+面）。 |
| 静态网格 | static mesh | スタティックメッシュ | 스태틱 메시 | 不变形的几何资产。 |
| 骨骼网格 | skeletal mesh | スケルタルメッシュ | 스켈레탈 메시 | 绑定骨骼可形变的网格。 |
| 顶点 | vertex | 頂点 | 정점 | 网格的基本顶点。 |
| 多边形 | polygon / tri | ポリゴン / トライ | 폴리곤 / 트라이 | 通常以三角面计数（tris）。 |
| UV | UV | UV | UV | 网格在 2D 纹理空间的坐标。 |
| UV 展开 | UV unwrap | UV展開 | UV 언래핑 | 把 3D 网格展平到 UV 空间。 |
| 重拓扑 | retopology | リトポロジー | 리토폴로지 | 重建干净、低面数的网格拓扑。 |
| 纹理 | texture | テクスチャ | 텍스처 | 贴到网格上的图像。 |
| 法线贴图 | normal map | ノーマルマップ | 노멀 맵 | 以 RGB 编码表面法线细节。 |
| 粗糙度贴图 | roughness map | ラフネスマップ | 러프니스 맵 | PBR 中控制表面粗糙度。 |
| 金属度贴图 | metalness map | メタルネスマップ | 메탈니스 맵 | PBR 中控制金属 / 非金属。 |
| 环境光遮蔽贴图 | ambient occlusion map (AO) | AOマップ | AO 맵 | 近似表现缝隙处的自遮蔽阴影。 |
| PBR | physically based rendering (PBR) | 物理ベースレンダリング | 물리 기반 렌더링 | 基于物理的渲染工作流。 |
| 材质 | material | マテリアル | 머티리얼 | 引擎中控制着色的资产；不要译"材料"。 |
| 着色器 | shader | シェーダー | 셰이더 | 运行在 GPU 的渲染程序。 |
| HLSL | HLSL | HLSL | HLSL | DirectX 着色器语言，UE 常用。 |
| GLSL | GLSL | GLSL | GLSL | OpenGL 着色器语言。 |
| URP | Universal Render Pipeline (URP) | URP | URP | Unity 的通用渲染管线，面向多平台性能。 |
| HDRP | High Definition Render Pipeline (HDRP) | HDRP | HDRP | Unity 的高清渲染管线，面向高端视觉。 |
| Lumen | Lumen | Lumen | Lumen | UE5 的动态全局光照方案。 |
| Nanite | Nanite | Nanite | Nanite | UE5 的虚拟几何系统，支持海量多边形。 |
| Niagara | Niagara | Niagara | Niagara | UE 的次世代粒子特效系统。 |
| 绘制调用 | draw call | ドローコール | 드로우 콜 | CPU 向 GPU 提交的渲染命令，数量直接影响性能。 |
| GPU 实例化 | GPU instancing | GPUインスタンシング | GPU 인스턴싱 | 一次 draw call 绘制多个相同网格。 |
| LOD | level of detail (LOD) | LOD | LOD | 按距离切换不同精度网格。 |
| 骨骼绑定 | rigging | リギング | 리깅 | 为模型搭建骨骼与控制器。 |
| 蒙皮 | skinning | スキニング | 스키닝 | 让网格顶点跟随骨骼变形。 |
| 骨骼 | skeleton / bone | スケルトン / ボーン | 스켈레톤 / 본 | 角色动画用的层级关节结构。 |
| 动作捕捉 | motion capture (mocap) | モーションキャプチャ | 모션 캡처 | 采集真人动作数据驱动角色。 |
| 动画剪辑 | animation clip | アニメーションクリップ | 애니메이션 클립 | 一段离散的动画数据。 |
| 动画状态机 | animation state machine | アニメーションステートマシン | 애니메이션 스테이트 머신 | 按条件切换动画状态的图。 |
| 形变目标 | blendshape / morph target | ブレンドシェイプ / モーフターゲット | 블렌드 셰이프 / 모프 타깃 | 顶点级表情/形状混合。 |
| 碰撞体 | collider | コライダー | 콜라이더 | 参与物理碰撞检测的形状。 |
| 刚体 | rigidbody | リジッドボディ | 리지드 바디 | 受物理引擎驱动的对象。 |
| 射线检测 | raycast | レイキャスト | 레이캐스트 | 沿射线查询命中物体。 |
| 布娃娃 | ragdoll | ラグドール | 래그돌 | 角色死亡后切换到骨骼物理模拟。 |
| 导航网格 | navmesh | ナビメッシュ | 내브메시 | AI 寻路用的可行走区域网格。 |
| 行为树 | behavior tree (BT) | ビヘイビアツリー | 비헤이비어 트리 | 游戏 AI 的分层决策结构。 |
| 烘焙 | baking | ベイク | 베이킹 | 把光照 / 导航 / 动画等预计算为资产。 |
| 光照贴图 | lightmap | ライトマップ | 라이트맵 | 烘焙静态光照的 2D 贴图。 |
| glTF | glTF | glTF | glTF | Khronos 的开放 3D 资产传输格式。 |
| USD | Universal Scene Description (USD) | USD | USD | Pixar 主导的大型场景描述格式。 |
| FBX | FBX | FBX | FBX | Autodesk 交换格式，业界常见但封闭。 |
| OBJ | OBJ | OBJ | OBJ | 简单的文本 3D 模型格式。 |
| IL2CPP | IL2CPP | IL2CPP | IL2CPP | Unity 将 C# IL 转为 C++ 再编译原生码的后端。 |
| DOTS | DOTS (Data-Oriented Technology Stack) | DOTS | DOTS | Unity 面向数据的高性能技术栈（ECS + Jobs + Burst）。 |
| Tick | tick | ティック | 틱 | 一次逻辑更新；Unity 的 Update / Unreal 的 Tick 保留原词。 |
| 构建 | build | ビルド | 빌드 | 打包成目标平台可执行包。 |
