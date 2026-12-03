# Mobile Native 术语表（种子 MVP）

> **6 语种表头**：`ZH` 简中 / `ZH-TW` 繁中 / `EN` / `JA` / `KO` / `ID` 印尼语；尚未填充的语种列留空，**不要**用简体机转繁体。新增条目请按 [schema.md](../../references/schema.md) 的语种策略填写。

| Term | EN | ZH | ZH-TW | JA | KO | ID | ZH Note |
|------|----|----|-------|----|----|----|---------|
| Swift | Swift | Swift | Swift | Apple 主推的多范式编程语言。 |
| SwiftUI | SwiftUI | SwiftUI | SwiftUI | Apple 的声明式 UI 框架。 |
| UIKit | UIKit | UIKit | UIKit | iOS 传统命令式 UI 框架。 |
| Combine | Combine | Combine | Combine | Apple 的响应式编程框架。 |
| Objective-C | Objective-C | Objective-C | Objective-C | Apple 历史主力语言，仍在老项目使用。 |
| Xcode | Xcode | Xcode | Xcode | Apple 官方 IDE。 |
| Swift Package Manager | Swift Package Manager (SPM) | Swift Package Manager / SPM | Swift Package Manager / SPM | Swift 官方包管理器。 |
| CocoaPods | CocoaPods | CocoaPods | CocoaPods | Ruby 实现的 iOS 依赖管理。 |
| Kotlin | Kotlin | Kotlin | Kotlin | JetBrains 开发、Google 推荐的 Android 首选语言。 |
| Jetpack Compose | Jetpack Compose | Jetpack Compose | Jetpack Compose | Android 官方声明式 UI 框架。 |
| Jetpack | Jetpack | Jetpack | Jetpack | Google 的 Android 库集合（含 Compose / Room / Navigation 等）。 |
| 协程 | coroutine | コルーチン | 코루틴 | 可挂起的轻量并发原语；Kotlin 协程的基础。 |
| Kotlin 协程 | Kotlin Coroutines | Kotlin コルーチン | Kotlin 코루틴 | Kotlin 官方并发方案。 |
| Flow | Flow | Flow | Flow | Kotlin 冷异步流；保留英文。 |
| StateFlow | StateFlow | StateFlow | StateFlow | Kotlin 热状态流，用作 UI 状态源。 |
| SharedFlow | SharedFlow | SharedFlow | SharedFlow | Kotlin 热共享流，用作事件总线。 |
| ViewModel | ViewModel | ViewModel | ViewModel | MVVM 中的视图-模型桥，保留英文。 |
| LiveData | LiveData | LiveData | LiveData | Jetpack 生命周期感知的可观察数据。 |
| Room | Room | Room | Room | Jetpack SQLite ORM 库。 |
| Hilt | Hilt | Hilt | Hilt | Jetpack 推荐的 DI 框架（基于 Dagger）。 |
| Activity | Activity | Activity | Activity | Android 页面级 UI 组件；保留英文。 |
| Fragment | Fragment | Fragment | Fragment | Android Activity 内可复用的 UI 片段；保留英文。 |
| Intent | Intent | Intent | Intent | Android 组件间通信消息；保留英文。 |
| Service | Service | Service | Service | Android 后台组件；保留英文与其他 service 区分。 |
| BroadcastReceiver | BroadcastReceiver | BroadcastReceiver | BroadcastReceiver | 接收系统/应用广播的组件。 |
| ContentProvider | ContentProvider | ContentProvider | ContentProvider | 跨应用数据共享组件。 |
| Gradle | Gradle | Gradle | Gradle | Android 主流构建工具。 |
| AndroidManifest.xml | AndroidManifest.xml | AndroidManifest.xml | AndroidManifest.xml | Android 应用清单文件。 |
| Info.plist | Info.plist | Info.plist | Info.plist | iOS 应用属性列表文件。 |
| 生命周期 | lifecycle | ライフサイクル | 라이프사이클 | App/组件的创建-可见-销毁等阶段。 |
| 主线程 | main thread / UI thread | メインスレッド | 메인 스레드 | 负责绘制 UI 和处理事件的线程。 |
| 后台 | background | バックグラウンド | 백그라운드 | App 不在前台的运行状态。 |
| 前台 | foreground | フォアグラウンド | 포어그라운드 | App 当前可见且交互的状态。 |
| 冷启动 | cold start | コールドスタート | 콜드 스타트 | App 从零进程启动。 |
| 热启动 | warm start | ウォームスタート | 웜 스타트 | App 进程存在但 UI 已回收后的启动。 |
| 推送通知 | push notification | プッシュ通知 | 푸시 알림 | 服务端主动下发给 App 的通知。 |
| APNs | Apple Push Notification service (APNs) | APNs | APNs | Apple 推送服务。 |
| FCM | Firebase Cloud Messaging (FCM) | FCM | FCM | Google 跨平台推送服务。 |
| 深链接 | deep link | ディープリンク | 딥 링크 | 从外部跳转到 App 内指定页面的链接。 |
| 通用链接 | Universal Link | Universal Link | 유니버설 링크 | iOS 深链接方案，基于 HTTPS 域名关联。 |
| App Link | App Link | App Link | App Link | Android 深链接方案，基于域名验证。 |
| 权限 | permission | 権限 / パーミッション | 권한 | App 访问敏感数据或硬件的授权。 |
| 运行时权限 | runtime permission | ランタイム権限 | 런타임 권한 | 首次访问时动态申请的权限（iOS/Android）。 |
| 签名 | code signing | コード署名 | 코드 사이닝 | 用证书对构建产物签名以证明来源。 |
| Provisioning Profile | provisioning profile | プロビジョニングプロファイル | 프로비저닝 프로파일 | iOS 描述文件；保留英文。 |
| Entitlement | entitlement | エンタイトルメント | 엔타이틀먼트 | iOS 应用权能声明；保留英文。 |
| TestFlight | TestFlight | TestFlight | TestFlight | Apple 的 Beta 测试分发平台。 |
| App Store Connect | App Store Connect | App Store Connect | App Store Connect | Apple 的 App 发布管理平台。 |
| Play Console | Google Play Console | Google Play Console | Google Play Console | Android 的 App 发布管理平台。 |
| React Native | React Native (RN) | React Native | React Native | Meta 的 JS 跨端原生渲染框架。 |
| Expo | Expo | Expo | Expo | React Native 的上层工具链与服务。 |
| Hermes | Hermes | Hermes | Hermes | React Native 的高性能 JS 引擎。 |
| Fabric | React Native Fabric | Fabric | Fabric | React Native 的新架构渲染系统；与 Azure/Hyperledger 同名需区分。 |
| Flutter | Flutter | Flutter | Flutter | Google 的 Dart 跨端自绘 UI 框架。 |
| Dart | Dart | Dart | Dart | Flutter 的编程语言。 |
| Widget | widget | ウィジェット | 위젯 | Flutter 的 UI 基本单元；不要译"组件"以免与 React 组件混淆。 |
| StatelessWidget | StatelessWidget | StatelessWidget | StatelessWidget | 无状态 widget。 |
| StatefulWidget | StatefulWidget | StatefulWidget | StatefulWidget | 有状态 widget。 |
| Kotlin Multiplatform | Kotlin Multiplatform (KMP) | Kotlin Multiplatform | Kotlin Multiplatform | 用 Kotlin 共享多端业务逻辑的方案。 |
| Taro | Taro | Taro | Taro | 京东开源的多端小程序跨端框架。 |
| UniApp | UniApp / uni-app | UniApp | UniApp | DCloud 的 Vue 系跨端框架。 |
| 模拟器 | simulator / emulator | シミュレータ / エミュレータ | 시뮬레이터 / 에뮬레이터 | iOS 用 simulator，Android 用 emulator，术语不能互换。 |
| 沙盒 | sandbox | サンドボックス | 샌드박스 | App 被限制的文件/系统访问环境。 |
| 钥匙串 | Keychain | キーチェーン | 키체인 | iOS/macOS 的安全凭证存储。 |
