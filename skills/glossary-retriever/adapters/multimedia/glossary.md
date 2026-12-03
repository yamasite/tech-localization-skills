# Multimedia 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 编解码器 | codec | コーデック | 코덱 | 编码器 + 解码器的合称，不要只说其中之一。 |
| 码率 | bitrate | ビットレート | 비트레이트 | 单位时间数据量，常用 kbps / Mbps。 |
| 帧率 | frame rate | フレームレート | 프레임 레이트 | 每秒帧数 fps。 |
| 分辨率 | resolution | 解像度 | 해상도 | 例如 1920×1080。 |
| 关键帧 | keyframe / I-frame | キーフレーム / Iフレーム | 키프레임 / I 프레임 | 可独立解码的帧。 |
| P 帧 | P-frame | Pフレーム | P 프레임 | 基于前向参考帧预测。 |
| B 帧 | B-frame | Bフレーム | B 프레임 | 双向预测帧。 |
| GOP | group of pictures (GOP) | GOP | GOP | 图像组，从一个 I 帧到下一个 I 帧之间的帧序列。 |
| NAL 单元 | NAL unit | NALユニット | NAL 유닛 | H.264/H.265 码流的基本传输单元。 |
| H.264 | H.264 / AVC | H.264 / AVC | H.264 / AVC | 广泛使用的视频编码标准。 |
| H.265 | H.265 / HEVC | H.265 / HEVC | H.265 / HEVC | H.264 的继任者，压缩率更高。 |
| AV1 | AV1 | AV1 | AV1 | 开放、免版税的新一代视频编码。 |
| VP9 | VP9 | VP9 | VP9 | Google 主导的开源视频编码。 |
| VVC | H.266 / VVC | H.266 / VVC | H.266 / VVC | 新一代视频编码标准，压缩率优于 HEVC。 |
| AAC | AAC | AAC | AAC | 主流音频编码格式。 |
| Opus | Opus | Opus | Opus | 低延迟、高质量音频编码，WebRTC 默认音频。 |
| 封装格式 | container format | コンテナフォーマット | 컨테이너 포맷 | 如 MP4、MKV、TS、WebM；别译"容器"。 |
| MP4 | MP4 | MP4 | MP4 | 基于 ISOBMFF 的通用封装。 |
| fMP4 | fMP4 / fragmented MP4 | fMP4 | fMP4 | 分片 MP4，CMAF / DASH / LL-HLS 基础。 |
| ISOBMFF | ISOBMFF | ISOBMFF | ISOBMFF | ISO Base Media File Format，MP4 的底层规范。 |
| 封装 | mux / muxing | 多重化 / Mux | 먹싱 | 将音视频轨合并到封装格式。 |
| 解封装 | demux / demuxing | 逆多重化 / Demux | 디먹싱 | 拆分封装格式回各自码流。 |
| 转码 | transcode | トランスコード | 트랜스코딩 | 从一种编码转到另一种编码。 |
| HLS | HTTP Live Streaming (HLS) | HLS | HLS | Apple 提出的基于 HTTP 的自适应流协议。 |
| LL-HLS | Low-Latency HLS (LL-HLS) | LL-HLS | LL-HLS | HLS 的低时延扩展。 |
| DASH | MPEG-DASH | MPEG-DASH | MPEG-DASH | 基于 HTTP 的通用自适应流标准。 |
| CMAF | Common Media Application Format (CMAF) | CMAF | CMAF | HLS/DASH 共用的分片格式。 |
| RTMP | Real-Time Messaging Protocol (RTMP) | RTMP | RTMP | 早期直播推流协议，现多用于摄推云。 |
| RTSP | Real-Time Streaming Protocol (RTSP) | RTSP | RTSP | 实时流控制协议，常用于监控摄像头。 |
| WebRTC | WebRTC | WebRTC | WebRTC | 浏览器与移动端低时延实时通信框架。 |
| SRT | Secure Reliable Transport (SRT) | SRT | SRT | 面向广电 / 公网传输的低时延可靠协议。 |
| 自适应码率 | adaptive bitrate (ABR) | 適応ビットレート / ABR | 적응형 비트레이트 / ABR | 根据带宽切换不同码率档。 |
| 清单 | manifest / playlist | マニフェスト / プレイリスト | 매니페스트 / 재생목록 | HLS 的 m3u8、DASH 的 MPD。 |
| 切片 | segment / chunk | セグメント / チャンク | 세그먼트 / 청크 | 自适应流中的分片。 |
| 色度抽样 | chroma subsampling | クロマサブサンプリング | 크로마 서브샘플링 | 4:2:0 / 4:2:2 / 4:4:4。 |
| 色彩空间 | color space | 色空間 | 색 공간 | Rec.709 / Rec.2020 / sRGB / Display P3 等。 |
| 色域 | color gamut | 色域 | 색역 | 色彩空间能表示的颜色范围。 |
| HDR | high dynamic range (HDR) | HDR | HDR | 高动态范围。 |
| HDR10 | HDR10 | HDR10 | HDR10 | 开放的 HDR 标准（静态元数据）。 |
| HDR10+ | HDR10+ | HDR10+ | HDR10+ | 带动态元数据的 HDR10 扩展。 |
| Dolby Vision | Dolby Vision | Dolby Vision | Dolby Vision | 杜比视界 HDR 方案（动态元数据）。 |
| HLG | Hybrid Log-Gamma (HLG) | HLG | HLG | 广播 / 直播友好的 HDR 传递函数。 |
| 时延 | latency | レイテンシー / 遅延 | 지연 시간 | 端到端总耗时；与 observability 的 latency 一致。 |
| 抖动 | jitter | ジッター | 지터 | 到达时间的随机波动。 |
| 卡顿 | rebuffering | バッファリング中断 | 리버퍼링 | 播放过程中重新缓冲。 |
| JPEG | JPEG | JPEG | JPEG | 有损图像格式。 |
| PNG | PNG | PNG | PNG | 无损图像格式，支持透明。 |
| WebP | WebP | WebP | WebP | Google 图像格式，兼顾有损 / 无损与透明。 |
| AVIF | AVIF | AVIF | AVIF | 基于 AV1 的下一代图像格式。 |
| HEIF | HEIF | HEIF | HEIF | 基于 HEVC 的图像容器（iPhone 默认）。 |
| EXIF | EXIF | EXIF | EXIF | 图像元数据标准（相机参数、拍摄时间等）。 |
| ICC 配置 | ICC profile | ICCプロファイル | ICC 프로파일 | 描述设备色彩特性的标准文件。 |
| FFmpeg | FFmpeg | FFmpeg | FFmpeg | 事实标准的音视频处理命令行 / 库。 |
| 点播 | video on demand (VOD) | オンデマンド / VOD | VOD | 非实时的已录制内容播放。 |
| 直播 | live streaming | ライブ配信 | 라이브 스트리밍 | 实时采集 / 推流 / 播放。 |
