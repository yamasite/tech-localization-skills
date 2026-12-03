# Adapter: Multimedia（Audio / Video / Image / Streaming）

## 1. Metadata

- id: `multimedia`
- name: Multimedia（音视频 / 图像 / 直播 / 流媒体）
- version: v0.1
- scope: 覆盖音频 / 视频 / 图像的编解码、封装、采集、处理、直播与点播、自适应码率、色彩与 HDR、图像格式与处理。**不覆盖** AR/VR 渲染管线（走 `arvr`）、游戏引擎资产（走 `game-dev`）、CDN 边缘与网络层（走 `devops-infra` / `cloud-services`）。

## 2. Detection

- **Strong signals**：`H.264` / `AVC` / `H.265` / `HEVC` / `AV1` / `VP9` / `VVC` / `H.266` / `AAC` / `Opus` / `FLAC` / `HLS` / `DASH` / `MPEG-DASH` / `RTMP` / `RTSP` / `WebRTC` / `SRT` / `LL-HLS` / `ABR` / `CMAF` / `fMP4` / `ISOBMFF` / `NAL unit` / `GOP` / `I-frame` / `P-frame` / `B-frame` / `keyframe` / `chroma subsampling` / `YUV420` / `HDR10` / `HDR10+` / `Dolby Vision` / `HLG` / `Rec.709` / `Rec.2020` / `EXIF` / `ICC profile`。
- **Weak signals**：`codec` / `bitrate` / `frame rate` / `resolution` / `container` / `mux` / `demux` / `encode` / `decode` / `transcode` / `stream` / `segment` / `manifest` / `playlist` / `frame` / `pixel` / `color space` / `gamma` / `latency` / `jitter`。
- **Anti-signals**：`stream`（Java Stream / Kafka Stream / Redis Stream）、`frame`（iframe HTML / stack frame）、`codec`（一般意义的"编码器"）、`container`（Docker 容器，该走 `devops-infra`）、`profile`（账户资料）。

## 3. Translation Policy

- **保留英文**：`H.264 / H.265 / AV1 / VP9 / HEVC / AVC / AAC / Opus / HLS / DASH / RTMP / RTSP / WebRTC / SRT / CMAF / GOP / NAL / YUV / HDR10 / HDR10+` 不翻译。
- **中文习惯**：
  - `codec` → "编解码器"（不要只说"编码器" / "解码器"）。
  - `encoder` → "编码器"；`decoder` → "解码器"。
  - `transcode` → "转码"（不是"转换码"）。
  - `mux` / `demux` → "封装 / 解封装"。
  - `container` → "封装格式"（不是"容器"，区别于 Docker）。
  - `bitrate` → "码率"；`frame rate` → "帧率"；`resolution` → "分辨率"。
  - `frame` → "帧"。
  - `keyframe` → "关键帧"；`I-frame` → "I 帧"；`GOP` → "GOP / 图像组"。
  - `chroma subsampling` → "色度抽样"。
  - `color space` → "色彩空间"；`gamut` → "色域"；`gamma` → "伽马"。
  - `HDR` → "HDR / 高动态范围"；`SDR` → "SDR / 标准动态范围"。
  - `latency` → "时延"（流媒体场景，不是"延迟" ，与观测领域习惯区分）；可接受"端到端时延"。
  - `jitter` → "抖动"。
  - `low latency` → "低时延"。
  - `manifest` / `playlist` → "清单 / 播放列表"。
  - `segment` → "切片"（流媒体分片）。
  - `ABR` → "自适应码率（ABR）"。
  - `streaming` → "流媒体"；`live streaming` → "直播"；`VOD` → "点播"。
  - `aspect ratio` → "宽高比"。
- **禁用译法**：
  - 不要把 `container` 在本领域译成"容器"。
  - 不要把 `stream` 译成"流水"。
  - 不要把 `GOP` 展开译成"图像组"后丢掉 GOP 原文（首次出现保留 GOP）。
- **标准链接优先**：ITU-T Rec.709 / Rec.2020 / ISO/IEC 14496（MPEG-4）/ RFC 8216（HLS）/ RFC 7826（RTSP 2.0）。

## 4. Clarification

- `stream`：音视频流？数据流（Kafka / Redis）？Java Stream？
- `frame`：视频帧？HTML iframe？栈帧？
- `container`：封装格式（MP4 / MKV / TS）？Docker 容器？
- `profile`：H.264/HEVC profile（Baseline/Main/High）？HDR 配置？ICC 色彩配置？用户资料？
- `SDR`：标准动态范围？软件定义无线电（Software Defined Radio）？
- `LUT`：查找表（颜色分级）？数字电路 LUT？

## 5. Output Notes

- Type 枚举：
  `codec / container / protocol / transport / color / hdr / image-format / pipeline-stage / quality-metric / streaming-mode / other`
- Confidence：命中 ITU-T / ISO / IETF RFC / W3C 规范 `high`；厂商文档 / 社区 wiki `medium`。
- Note 建议挂规范号（如 RFC 8216、ITU-T H.265）或 MDN / web.dev 链接。

## 6. Sources（权威来源）

- RFC 8216（HLS）：https://datatracker.ietf.org/doc/html/rfc8216
- RFC 7826（RTSP 2.0）：https://datatracker.ietf.org/doc/html/rfc7826
- ITU-T Recommendations（H.264 / H.265 / H.266）：https://www.itu.int/rec/T-REC-H/en
- MPEG / ISO/IEC 14496：https://www.iso.org/standard/74429.html
- W3C Media：https://www.w3.org/TR/media-source-2/
- web.dev Media：https://web.dev/learn/images / https://web.dev/articles/fast
- MDN Media：https://developer.mozilla.org/en-US/docs/Web/Media
- Khronos glTF / Vulkan：https://www.khronos.org/
- FFmpeg Documentation：https://ffmpeg.org/documentation.html
- Apple HLS：https://developer.apple.com/streaming/
