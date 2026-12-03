# Adapter: Mobile Native（iOS / Android / 跨端）

## 1. Metadata

- id: `mobile-native`
- name: Mobile Native（iOS / Android / 跨端）
- version: v0.1
- scope: 覆盖 iOS 原生（Swift / SwiftUI / UIKit / Combine / Core Data）、Android 原生（Kotlin / Jetpack Compose / Coroutines / Room / Hilt）、跨端（React Native / Flutter / Kotlin Multiplatform / Taro / UniApp）、应用生命周期、权限、推送、应用商店发布。**不覆盖** 前端 Web（走 `frontend-web`）、AR/XR（走 `arvr`）、多媒体 codec（走 `multimedia`）。

## 2. Detection

- **Strong signals**：`Swift` / `SwiftUI` / `UIKit` / `Combine` / `Objective-C` / `Core Data` / `Kotlin` / `Jetpack Compose` / `Jetpack` / `Coroutines` / `Kotlin Multiplatform` / `KMP` / `Room` / `Hilt` / `Dagger` / `Flow` / `StateFlow` / `LiveData` / `ViewModel` / `Activity` / `Fragment` / `Intent` / `Service` / `BroadcastReceiver` / `ContentProvider` / `Info.plist` / `AndroidManifest.xml` / `Gradle` / `CocoaPods` / `Swift Package Manager` / `SPM` / `App Clip` / `WidgetKit` / `ARKit` / `RealityKit`（跨到 arvr 时优先 arvr） / `React Native` / `RN` / `Flutter` / `Dart` / `widget` / `Taro` / `UniApp` / `Expo` / `FCM` / `APNs` / `TestFlight` / `App Store` / `Play Store` / `Play Console` / `provisioning profile` / `code signing` / `entitlement`。
- **Weak signals**：`app` / `view` / `controller` / `model` / `activity` / `fragment` / `intent` / `service` / `push notification` / `deep link` / `universal link` / `app link` / `permission` / `lifecycle` / `thread` / `main thread` / `UI thread` / `background` / `foreground` / `storage` / `cache` / `SQLite` / `SharedPreferences` / `UserDefaults`。
- **Anti-signals**：`activity`（日志活动 / 用户活动指标）、`fragment`（DOM fragment / URL fragment）、`intent`（用户意图 LLM prompt 领域 / 法律意图）、`service`（后端服务 / K8s Service）、`widget`（桌面 widget / 前端 UI 组件）、`view`（数据库视图 databases）、`model`（ML 模型 data-ai / UML 数据模型）、`flow`（工作流 / 流量）、`Dart`（飞镖）。

## 3. Translation Policy

- **保留英文**：`Swift / SwiftUI / UIKit / Combine / Kotlin / Jetpack Compose / Jetpack / Coroutines / Flow / StateFlow / LiveData / ViewModel / Activity / Fragment / Intent / Service / BroadcastReceiver / Gradle / CocoaPods / SPM / React Native / Flutter / Dart / widget / Taro / UniApp / Expo / FCM / APNs / TestFlight / App Store / Play Store` 不翻译。
- **中文习惯**：
  - `app` → "App / 应用"（视语气选）。
  - `activity` → "Activity"（Android 组件保留英文，不译"活动"）。
  - `fragment` → "Fragment"（Android 保留英文，不译"碎片"）。
  - `intent` → "Intent"（Android 组件保留英文，不译"意图"）。
  - `service` → "Service"（Android 后台组件保留，不与 K8s/云服务的 service 混淆）。
  - `view controller` → "视图控制器"（UIKit）。
  - `lifecycle` → "生命周期"。
  - `coroutine` → "协程"。
  - `Flow / StateFlow / SharedFlow` → 保留英文（Kotlin 特定术语）。
  - `ViewModel` → "ViewModel"，保留英文。
  - `binding` → "绑定"；`data binding` → "数据绑定"。
  - `Compose` → "Compose"（Jetpack Compose 专名，保留）。
  - `composable` → "Composable 函数 / 可组合函数"（首次出现给中文）。
  - `navigation` → "导航"；`navigation controller` → "导航控制器"。
  - `push notification` → "推送通知"。
  - `deep link` → "深链接 / Deep Link"；`universal link` → "通用链接（iOS）"；`app link` → "App Link（Android）"。
  - `permission` → "权限"。
  - `main thread` / `UI thread` → "主线程 / UI 线程"。
  - `background` / `foreground` → "后台 / 前台"。
  - `storage` → "存储"；`UserDefaults` / `SharedPreferences` 保留英文。
  - `provisioning profile` → "Provisioning Profile / 描述文件"。
  - `code signing` → "代码签名"。
  - `entitlement` → "Entitlement / 权能"（iOS 专名多保留英文）。
  - `App Clip` → 保留英文（iOS 轻 App）。
  - `widget` → 在 iOS/Android 系统桌面场景 → "小组件 / widget"；Flutter 语境 → "widget"保留英文（Flutter 核心概念，不是桌面小组件）。
- **禁用译法**：
  - 不要把 Android 的 `Activity` / `Fragment` / `Intent` / `Service` 译成中文日常词，它们是框架专名。
  - 不要把 `Flutter widget` 译成"组件"（会与 React/Vue 的 component 混淆，且官方就叫 widget）。
  - 不要把 `ViewModel` 译成"视图模型"（行业保留英文）。
- **厂商 / 版本**：`iOS 17` / `Android 14` / `Swift 5.9` / `Kotlin 2.0` / `Flutter 3.x`，保留官方写法；`iOS` 小写 i 大写 OS。

## 4. Clarification

- `activity`：Android Activity？用户活动指标（analytics）？一般活动？
- `fragment`：Android Fragment？DOM DocumentFragment？URL fragment (#)？
- `intent`：Android Intent？LLM 用户意图（prompt-agent-engineering）？
- `service`：Android Service？后端微服务（devops-infra / cloud-services）？K8s Service？
- `widget`：Flutter widget？iOS/Android 桌面小组件？前端 UI widget（frontend-web）？
- `view`：UIKit view？数据库视图（databases）？一般视图？
- `app`：原生 App？Web App？小程序？
- `push`：推送通知？Git push？栈 push？

## 5. Output Notes

- Type 枚举：
  `platform / language / ui-framework / arch-component / concurrency / persistence / distribution / tooling / notification / deep-linking / other`
- Confidence：命中 Apple / Google 官方文档或 Kotlin/Swift 官方 spec 给 `high`；命中 RN / Flutter / 跨端厂商官方文档给 `high`；社区博客给 `medium`。

## 6. Sources（权威来源）

- Apple Developer Documentation：https://developer.apple.com/documentation/
- Apple Human Interface Guidelines：https://developer.apple.com/design/human-interface-guidelines
- Swift 官方：https://www.swift.org/documentation/
- Android Developers（中文）：https://developer.android.com/?hl=zh-cn
- Material Design 3：https://m3.material.io/
- Kotlin Docs（中文）：https://book.kotlincn.net/
- Jetpack Compose：https://developer.android.com/jetpack/compose
- React Native Docs：https://reactnative.dev/docs/
- Flutter Docs（中文）：https://flutter.cn/docs
- Taro 文档：https://docs.taro.zone/
