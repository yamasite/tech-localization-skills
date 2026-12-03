# Networking 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| 传输控制协议 | Transmission Control Protocol (TCP) | TCP | TCP | 面向连接、可靠的传输层协议。 |
| 用户数据报协议 | User Datagram Protocol (UDP) | UDP | UDP | 无连接、不保证可靠性的传输层协议。 |
| QUIC | QUIC | QUIC | QUIC | 基于 UDP 的现代传输协议，HTTP/3 底层。 |
| 三次握手 | three-way handshake | 3ウェイハンドシェイク | 3웨이 핸드셰이크 | TCP 建立连接的 SYN/SYN-ACK/ACK 过程。 |
| 拥塞控制 | congestion control | 輻輳制御 | 혼잡 제어 | TCP/QUIC 根据丢包/时延调整发送速率。 |
| 流量控制 | flow control | フロー制御 | 흐름 제어 | 基于接收窗口防止接收方被淹没。 |
| 拥塞窗口 | congestion window (cwnd) | 輻輳ウィンドウ | 혼잡 윈도우 | 发送方当前允许在途的字节数。 |
| BBR | BBR | BBR | BBR | Google 提出的基于带宽-时延乘积的拥塞控制。 |
| 队头阻塞 | head-of-line blocking (HoL blocking) | ヘッドオブラインブロッキング | 헤드 오브 라인 블로킹 | 队列前端阻塞导致后续全部等待；HTTP/2 是 TCP 层 HoL 被 QUIC 解决。 |
| 多路复用 | multiplexing | 多重化 / マルチプレキシング | 멀티플렉싱 | 多个逻辑流共享一条连接。 |
| HTTP/1.1 | HTTP/1.1 | HTTP/1.1 | HTTP/1.1 | 持久连接 + 管线化的 HTTP 基线版本。 |
| HTTP/2 | HTTP/2 | HTTP/2 | HTTP/2 | 二进制分帧 + 多路复用，仍跑在 TCP 上。 |
| HTTP/3 | HTTP/3 | HTTP/3 | HTTP/3 | 基于 QUIC 的 HTTP；解决 TCP 层 HoL 阻塞。 |
| TLS 握手 | TLS handshake | TLSハンドシェイク | TLS 핸드셰이크 | 协商加密套件、证书、会话密钥。 |
| mTLS | mutual TLS (mTLS) | 相互TLS / mTLS | 상호 TLS | 客户端与服务端双向证书认证。 |
| 0-RTT | 0-RTT | 0-RTT | 0-RTT | 零往返时延即开始发应用数据（TLS 1.3/QUIC）。 |
| ALPN | Application-Layer Protocol Negotiation (ALPN) | ALPN | ALPN | TLS 握手阶段协商上层协议（如 h2/h3）。 |
| SNI | Server Name Indication (SNI) | SNI | SNI | TLS 扩展，指示目标主机名。 |
| HSTS | HTTP Strict Transport Security (HSTS) | HSTS | HSTS | 强制浏览器只用 HTTPS 访问。 |
| CORS | Cross-Origin Resource Sharing (CORS) | CORS | CORS | 跨源资源共享策略。 |
| CSP | Content Security Policy (CSP) | CSP | CSP | 内容安全策略，缓解 XSS。 |
| 套接字 | socket | ソケット | 소켓 | 传输层接口抽象。 |
| 端口 | port | ポート | 포트 | 区分同主机多进程的 16 位编号。 |
| 数据包 | packet | パケット | 패킷 | 网络层数据单元。 |
| 数据报 | datagram | データグラム | 데이터그램 | 不保证可靠的独立消息单元（UDP）。 |
| 帧 | frame | フレーム | 프레임 | 数据链路层单元（以太网）或 HTTP/2 帧。 |
| DNS | Domain Name System (DNS) | DNS | DNS | 域名到 IP 的分布式解析系统。 |
| DoH | DNS over HTTPS (DoH) | DoH | DoH | 加密 DNS 查询以 HTTPS 承载。 |
| CNAME | CNAME record | CNAME | CNAME | 域名别名记录。 |
| CDN | content delivery network (CDN) | CDN | CDN | 将内容缓存到靠近用户的边缘节点。 |
| 边缘节点 | edge (edge node / PoP) | エッジ | 엣지 | CDN 的就近服务节点。 |
| 源站 | origin | オリジン | 오리진 | CDN 回源的源头服务器。 |
| 缓存命中 | cache hit | キャッシュヒット | 캐시 히트 | 请求被缓存直接响应。 |
| 缓存失效 | cache miss | キャッシュミス | 캐시 미스 | 缓存没有，回源获取。 |
| Cache-Control | Cache-Control | Cache-Control | Cache-Control | HTTP 缓存策略头。 |
| ETag | ETag | ETag | ETag | 资源版本标识，用于条件请求。 |
| 负载均衡 | load balancing | ロードバランシング | 로드 밸런싱 | 把请求分发到多个后端。 |
| 反向代理 | reverse proxy | リバースプロキシ | 리버스 프록시 | 客户端看不到后端真实服务器。 |
| 轮询 | round-robin | ラウンドロビン | 라운드 로빈 | 依次分发到后端的策略。 |
| 会话保持 | sticky session | スティッキーセッション | 고정 세션 | 同一用户后续请求固定到同一后端。 |
| NAT | network address translation (NAT) | NAT | NAT | 私网/公网地址转换。 |
| MTU | maximum transmission unit (MTU) | MTU | MTU | 链路允许的最大数据包大小。 |
| MSS | maximum segment size (MSS) | MSS | MSS | TCP 载荷最大段大小。 |
| IPv4 | IPv4 | IPv4 | IPv4 | 32 位 IP 地址。 |
| IPv6 | IPv6 | IPv6 | IPv6 | 128 位 IP 地址；支持更大地址空间。 |
| CIDR | Classless Inter-Domain Routing (CIDR) | CIDR | CIDR | 无类域间路由，如 `10.0.0.0/8`。 |
| BGP | Border Gateway Protocol (BGP) | BGP | BGP | 自治系统间路由协议；互联网骨干协议。 |
| 任播 | anycast | エニーキャスト | 애니캐스트 | 同一 IP 被多个节点宣告，路由到最近的一个。 |
| 往返时延 | round-trip time (RTT) | ラウンドトリップ時間 / RTT | 왕복 시간 / RTT | 请求到响应的往返总耗时。 |
| 带宽 | bandwidth | 帯域幅 | 대역폭 | 单位时间最大传输量。 |
| 吞吐量 | throughput | スループット | 처리량 | 实际达成的数据传输速率。 |
| 时延 | latency | レイテンシー / 遅延 | 지연 시간 | 单向/端到端耗时；与 multimedia/observability 一致。 |
| WebSocket | WebSocket | WebSocket | WebSocket | 全双工长连接协议，升级自 HTTP。 |
| SSE | Server-Sent Events (SSE) | SSE | SSE | 单向服务端推送，基于 HTTP 长连接。 |
| 重试退避 | exponential backoff | 指数バックオフ | 지수 백오프 | 失败后按指数时间等待再重试。 |
| VPN | virtual private network (VPN) | VPN | VPN | 虚拟专用网络。 |
| WireGuard | WireGuard | WireGuard | WireGuard | 轻量级现代 VPN 协议。 |
