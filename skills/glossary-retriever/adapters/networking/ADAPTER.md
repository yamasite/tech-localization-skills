# Adapter: Networking（TCP/IP / HTTP / TLS / DNS / CDN / Routing）

## 1. Metadata

- id: `networking`
- name: Networking（计算机网络 / 协议 / CDN）
- version: v0.1
- scope: 覆盖 TCP/UDP/QUIC、HTTP/1.1/2/3、TLS 1.3、DNS、WebSocket、CDN 缓存、负载均衡、BGP/OSPF、NAT、VPN、IPv4/IPv6、WebRTC 信令层。**不覆盖** 服务网格 / Ingress（走 `devops-infra`）、音视频 WebRTC 应用层（走 `multimedia`）、身份认证（走 `security-identity`）。

## 2. Detection

- **Strong signals**：`TCP` / `UDP` / `QUIC` / `HTTP/1.1` / `HTTP/2` / `HTTP/3` / `TLS 1.3` / `mTLS` / `ALPN` / `SNI` / `HSTS` / `HPACK` / `HTTP frame` / `multiplexing` / `head-of-line blocking` / `three-way handshake` / `TIME_WAIT` / `congestion control` / `BBR` / `Cubic` / `TCP fast open` / `0-RTT` / `WebSocket` / `SSE` / `CORS` / `CSP` / `CDN` / `cache-control` / `stale-while-revalidate` / `DNS` / `DoH` / `DoT` / `CNAME` / `NS record` / `BGP` / `OSPF` / `NAT` / `CGNAT` / `IPv4` / `IPv6` / `MTU` / `MSS`。
- **Weak signals**：`socket` / `port` / `connection` / `handshake` / `packet` / `datagram` / `header` / `method` / `status code` / `redirect` / `timeout` / `retry` / `load balancer` / `proxy` / `reverse proxy` / `forward proxy` / `round-robin` / `sticky session` / `cache` / `origin` / `edge` / `latency` / `bandwidth` / `throughput`。
- **Anti-signals**：`cache`（CPU 缓存 / 浏览器资源缓存语境外）、`proxy`（AI agent proxy / 代理人）、`port`（港口 / 代码移植）、`redirect`（重定向——UI 跳转）、`method`（方法学 / OOP 方法）、`latency`（音视频时延走 multimedia / 可观测性 SLO 走 observability 时要区分上下文）。

## 3. Translation Policy

- **保留英文**：`TCP / UDP / QUIC / HTTP / TLS / HTTP/2 / HTTP/3 / HSTS / HPACK / ALPN / SNI / CORS / CSP / DNS / DoH / DoT / BGP / OSPF / NAT / MTU / MSS / CDN / URL / URI / URN` 不翻译。
- **中文习惯**：
  - `handshake` → "握手"；`three-way handshake` → "三次握手"。
  - `congestion control` → "拥塞控制"；`flow control` → "流量控制"。
  - `head-of-line blocking` → "队头阻塞"（不是"头阻塞"）。
  - `multiplexing` → "多路复用"。
  - `socket` → "套接字 / Socket"（两种都可，行业多保留英文）。
  - `packet` → "数据包"；`datagram` → "数据报"。
  - `port` → "端口"。
  - `load balancer` → "负载均衡器"；`load balancing` → "负载均衡"。
  - `round-robin` → "轮询"（不是"环形"）。
  - `sticky session` → "会话保持 / 粘性会话"。
  - `proxy` → "代理"；`reverse proxy` → "反向代理"；`forward proxy` → "正向代理"。
  - `origin` → "源站"（CDN 语境）；`edge` → "边缘节点"。
  - `cache hit / miss` → "缓存命中 / 未命中"。
  - `TTL` → "生存时间 / TTL"（DNS/缓存都用）。
  - `redirect` → "重定向"（HTTP 301/302）。
  - `request / response` → "请求 / 响应"。
  - `bandwidth` → "带宽"；`throughput` → "吞吐量"；`latency` → "时延"（与 multimedia 一致）。
  - `zero-RTT / 0-RTT` → "0-RTT（零往返时延）"首次出现。
  - `network namespace` → "网络命名空间"。
- **HTTP 方法**：`GET / POST / PUT / PATCH / DELETE / HEAD / OPTIONS` 全大写保留英文。
- **状态码**：`200 OK` / `301 Moved Permanently` / `404 Not Found` / `502 Bad Gateway`——数字+英文短语保留原文，补中文短解释在 Notes。
- **禁用译法**：
  - 不要把 `handshake` 译成"握手协议"——`handshake` 本身就是动作。
  - 不要把 `edge` 译成"边缘计算节点"，后者是更窄的概念（edge computing）。
  - 不要把 `origin` 在 CDN 译成"起源"。

## 4. Clarification

- `proxy`：网络代理？Agent proxy（提示工程）？销售代理？
- `session`：TCP/HTTP 会话？登录会话（security-identity）？
- `cache`：HTTP 缓存？CDN 缓存？CPU 缓存？应用层缓存 Redis？
- `load balancer`：L4 LB？L7 LB？DNS LB？
- `tunnel`：VPN 隧道？SSH 隧道？HTTP CONNECT 隧道？
- `peer`：BGP peer？P2P peer？同事？
- `frame`：HTTP/2 帧？Ethernet 帧？视频帧（走 multimedia）？

## 5. Output Notes

- Type 枚举：
  `protocol / transport / application-layer / routing / security-layer / dns / cdn-feature / load-balancing / performance-metric / addressing / other`
- Confidence：命中 IETF RFC、W3C、MDN 官方文档给 `high`；命中厂商博客或 Cloudflare Learning 给 `medium`。

## 6. Sources（权威来源）

- IETF RFC 索引：https://www.rfc-editor.org/
- HTTP/1.1：https://datatracker.ietf.org/doc/html/rfc9110
- HTTP/2：https://datatracker.ietf.org/doc/html/rfc9113
- HTTP/3：https://datatracker.ietf.org/doc/html/rfc9114
- QUIC：https://datatracker.ietf.org/doc/html/rfc9000
- TLS 1.3：https://datatracker.ietf.org/doc/html/rfc8446
- DNS：https://datatracker.ietf.org/doc/html/rfc1035
- MDN HTTP：https://developer.mozilla.org/zh-CN/docs/Web/HTTP
- Cloudflare Learning Center：https://www.cloudflare.com/learning/
- web.dev Performance：https://web.dev/learn/performance
