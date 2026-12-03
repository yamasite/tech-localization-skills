# Adapter: AR/VR

## 1. Metadata

- id: `arvr`
- name: AR / VR / MR / XR（扩展现实与空间计算）
- version: v0.2
- scope: 覆盖头显硬件、空间追踪、渲染、输入交互、平台 SDK（ARCore / ARKit / visionOS RealityKit / WebXR / OpenXR / Meta Spatial SDK）。不覆盖"移动端 AR 营销滤镜"与"影视 3D 立体电影"。

## 2. Detection

- **Strong signals**：`ARKit` / `ARCore` / `visionOS` / `ImmersiveSpace` / `RealityKit` / `RealityView` / `OpenXR` / `WebXR` / `Meta Spatial SDK` / `passthrough` / `foveated rendering` / `HMD` / `3DoF` / `6DoF`。命中 1 条即判定。
- **Weak signals**：`AR` / `VR` / `XR` / `tracking` / `anchor` / `plane detection` / `pose` / `SLAM` / `latency` / `FPS` / `HMD` / `boundary` / `locomotion`。命中 ≥ 2 条判定。
- **Anti-signals**：`AR`（阿根廷国家代码）、`VR`（Virtual Router 网络设备）、`MR`（Magnetic Resonance 医学影像）——若上下文强烈暗示这些领域则不判定为 arvr。

详见 [keywords.md](keywords.md)。

## 3. Translation Policy

- **保留英文**：`passthrough` / `foveated rendering` / `SLAM` / `anchor` / `trackable` / `hit test` / `pose` 在日韩场景优先用英文或片假名。
- **缩写**：AR / VR / MR / XR / HMD / FOV / IPD / DoF 首次出现给 "展开 (缩写)"，之后用缩写。
- **平台专名**：`visionOS` 小写 v；`RealityKit` 驼峰；`Kubernetes` 风格的品牌大小写保持原样。
- **晕动症**：JA 用 `VR酔い`，KO 用 `VR 멀미`；不要译成"晕车"。
- **Cloud Anchors / VPS / GeospatialPose** 为 Google ARCore 专有词，不翻译，Note 里写明厂商。

## 4. Clarification

以下情况应追问：

- `pose`：姿态？还是 "姿势"（健身/舞蹈）？
- `anchor`：ARKit/ARCore 的空间锚点？还是 UI 的定位锚点？
- `Meta`：Meta Platforms？还是 metadata 缩写？
- `space`：ImmersiveSpace？还是 "空间"泛指？

## 5. Output Notes

- Type 枚举（覆盖 schema.md 默认）：
  `acronym / hardware / tracking / rendering / input / sdk / platform / cloud / metric / other`
- Confidence：命中官方文档（developer.apple.com / developers.google.com / w3.org/TR/webxr / developers.meta.com）的给 `high`；命中 keywords.md 但无官方链接的给 `medium`；仅出现一次且无上下文的给 `low`。

## 6. Sources（权威来源）

- Apple HIG for visionOS: https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos
- ARKit: https://developer.apple.com/documentation/arkit
- RealityKit: https://developer.apple.com/documentation/realitykit
- ARCore: https://developers.google.com/ar
- WebXR: https://www.w3.org/TR/webxr/
- OpenXR: https://www.khronos.org/openxr/
- Meta XR SDKs: https://developers.meta.com/horizon/documentation/
