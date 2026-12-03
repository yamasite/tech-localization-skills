# Strong signals
- TCP, UDP, QUIC, SCTP, IP, ICMP, ARP
- HTTP/1.1, HTTP/2, HTTP/3, h2, h3, HTTPS
- TLS 1.3, TLS 1.2, mTLS, SSL, ALPN, SNI, HSTS, OCSP stapling, certificate pinning
- HPACK, QPACK, HTTP frame, stream, multiplexing, head-of-line blocking, HoL blocking
- three-way handshake, four-way handshake, TIME_WAIT, FIN, SYN, ACK, RST
- congestion control, congestion window, slow start, BBR, CUBIC, Reno, PRR
- flow control, sliding window, receive window, rwnd, cwnd
- TCP fast open, 0-RTT, 1-RTT, zero-RTT
- WebSocket, Server-Sent Events, SSE, long polling
- CORS, CSP, COOP, COEP, SameSite, Referrer-Policy
- DNS, DoH, DoT, DNSSEC, A record, AAAA record, CNAME, MX, NS, PTR, SRV, TXT, SOA
- CDN, edge, origin shield, cache purge, cache key
- Cache-Control, ETag, Last-Modified, Vary, stale-while-revalidate, immutable
- BGP, OSPF, IS-IS, RIP, MPLS, VRRP, ECMP, anycast, unicast, multicast
- NAT, CGNAT, PAT, port forwarding, hairpin NAT, full cone, symmetric NAT
- IPv4, IPv6, CIDR, subnet mask, dual stack, 6to4
- MTU, MSS, path MTU discovery, fragmentation
- load balancing, round-robin, least connections, consistent hashing
- L4 LB, L7 LB, reverse proxy, forward proxy, SOCKS, HAProxy, Envoy, Nginx
- VPN, WireGuard, IPsec, OpenVPN, IKE, ESP

# Weak signals
- socket, port, connection, keepalive, pipelining
- handshake, packet, datagram, segment, frame
- header, request, response, method, status code
- redirect, timeout, retry, backoff
- proxy, gateway, firewall, ACL, egress, ingress
- cache, origin, edge, hit, miss, eviction
- latency, bandwidth, throughput, RTT, jitter, packet loss
- route, routing table, next hop, peer, neighbor
- tunnel, encapsulation, overlay, underlay

# Anti-signals
- cache（CPU L1/L2 缓存除非上下文明确是网络）
- proxy（AI agent proxy 走 prompt-agent-engineering / 销售代理）
- port（港口 / 代码移植）
- redirect（UI 跳转）
- method（方法学 / 一般意义）
- frame（视频帧走 multimedia / 游戏 Tick 帧走 game-dev / 栈帧）
- session（登录会话走 security-identity）
- latency（与 multimedia / observability 都共享，按上下文分）
- hit（命中率 / 热门）
- tunnel（隧道工程）
