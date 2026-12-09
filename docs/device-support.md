# 多设备适配矩阵 / Multi-device adaptation matrix

## 状态 / Status

**只有小米手环 9 Pro 已有本项目用户验收。以下其它设备均为布局候选，不是已支持、已发布或已完成真机验证。** 同屏幕、同设备系列或出现在 AstroBox 中不等于包体兼容。地区、固件、芯片、Vela API、原生控件及安装策略可能不同。

**Only Xiaomi Smart Band 9 Pro has owner acceptance for this app. Every other device below is a layout candidate, not verified support or a published release.** Matching screens, series names or AstroBox entries do not prove package compatibility. Region, firmware, chipset, Vela APIs, native controls and installation policies can differ.

范围严格限定为用户截图中的 17 个 AstroBox 设备 ID（包括标为已使用的机型）。14 个已有布局候选与 3 个待平台验证项分别列出；不扩展其它机型。

Scope is exactly the 17 AstroBox device IDs in the owner's screenshots, including entries marked already used. Keep the 14 layout candidates separate from three deferred platforms; do not add other models.

## 候选清单 / Candidates

| 预览组 / Preview profile | 物理屏幕 / Physical screen | AstroBox ID | 设备 / Models |
| --- | --- | --- | --- |
| `band9` | 192 × 490 胶囊 / capsule | `xmb9` | Band 9 / NFC（AstroBox 共用 ID / shared ID） |
| `band11` | 212 × 520 胶囊 / capsule | `xmb10`, `xmb10nfc`, `xmb11`, `xmb11nfc` | Band 10 / 10 NFC / 11 / 11 NFC |
| `bandpro` | 336 × 480 矩形 / rectangular | `xmb9p`, `xmb10p` | Band 9 Pro / 10 Pro |
| `watch6` | 432 × 514 矩形 / rectangular | `xmrw5`, `xmrw6` | REDMI Watch 5 / 6（非 Active / not Active） |
| `round466` | 466 × 466 圆形 / round | `xmws3`, `xmws4`, `xmws441`, `xmws541` | Watch S3 / S4 系列（含 Sport）/ S4 41mm / S5 41mm |
| `round480` | 480 × 480 圆形 / round | `xmws5` | Watch S5 系列 / series |
| 待平台验证 / Platform validation pending | 暂不生成映射 / no package mapping | `xmws4xring`, `xmrw5xring` | Watch S4 15 周年纪念版 / 15th anniversary、REDMI Watch 5 eSIM |

NFC、eSIM 和国际版只在登记表确实映射至该 ID 时归组，不据名称推断。小尺寸 41mm 与大尺寸圆屏虽可能有相同分辨率，实际字号、触摸面积仍需分别验收。

NFC, eSIM and international variants are grouped only where the registry explicitly maps them to that ID. A 41mm watch needs separate physical readability and touch-target acceptance even when its resolution matches a larger model.

vivo WATCH GT 2（`vivowgt2`）也在本轮要求中，但暂不交付小米包。其官方屏幕为 432 × 514，BlueOS 振动、亮度模块分别为 `@blueos.hardware.vibrator.vibrator` 与 `@blueos.hardware.display.brightness`，不同于本项目的 Vela 模块；需要移植并独立构建/验收。公开跨品牌资源也为 vivo 指向单独的 production RPK，这不是本应用兼容性证明。

vivo WATCH GT 2 (`vivowgt2`) is in scope but does not receive the Xiaomi package. Its official display is 432 × 514; BlueOS documents `@blueos.hardware.vibrator.vibrator` and `@blueos.hardware.display.brightness`, unlike this app's Vela modules. A separate port/build and acceptance are required. Public cross-vendor resources also map vivo to a separate production RPK; this is not evidence of compatibility for this app.

## 实现与限制 / Implementation and limits

- `scripts/device-profiles.cjs` 是本地候选与屏幕配置；不改 CreatorConsole 的 `main`，不自动增加商店支持标签。It is a local layout registry, not store metadata. No automatic changes to CreatorConsole's `main` branch or supported-device labels.
- 统一 `designWidth: 336`；预览根据屏幕比例计算逻辑高度，使用真实页面和状态，不为每个型号复制业务逻辑。Keep designWidth 336 and derive logical preview height from physical aspect ratio; use real pages and state instead of per-model business logic.
- 胶囊、圆屏使用 Vela `shape` 查询，宽矩形使用原有宽度条件。圆屏缩小主按钮和节拍格，Tap Tempo 使用横向按钮，原生滚轮仍保留自然高度，不裁剪滚轮。Shape queries handle capsules and circles; the existing width query handles wide rectangles. Round layouts use smaller play/beat controls and a horizontal Tap Tempo button. Native wheels retain their natural height rather than being clipped.
- Band 9 的运行时与媒体查询支持、原生滚轮实际高度、屏幕是否扣除状态区、物理触摸尺寸均待真机核实。Band 9 runtime/media-query support, native picker height, system insets and physical hit targets require hardware checks.
- 本地工具链没有找到明确的玄戒目标配置。这不是“不支持”的证据，也不足以认定可共用 BES 包；两种玄戒机型暂不进入包体映射。No explicit XRing target configuration was found in the local toolkit. This proves neither incompatibility nor BES package reuse; both variants remain deferred.
- vivo 为明确的待移植目标，不纳入其它品牌、Android/Wear OS、老款未登记设备或名称相近的 Active/Lite。vivo is an explicit deferred porting target. Do not infer support for other vendors, Android/Wear OS, unregistered older models or similarly named Active/Lite editions.

## 可重复验证 / Reproducible verification

```bash
npm test
PORT=4176 npm run preview
npm run build
```

使用 Playwright 的 `browser_run_code_unsafe` 加载 `scripts/verify-preview.cjs`（文件内容是接收 Page 的异步函数表达式）。默认访问本机 4176 端口，依次检查所有案例的加载、矩形越界、文字溢出及圆形/胶囊边界。返回的 `failures` 必须为空。案例链接在预览首页；除基准 `bandpro` 不加前缀外，均以表中的预览组作为前缀。该脚本不安装依赖、不连接设备，也不验证真实触摸或振动。

Load `scripts/verify-preview.cjs` through Playwright's `browser_run_code_unsafe` file option. It is an async function expression receiving a Page, visiting localhost port 4176 by default. It checks every case for rendering failures, overflow and text/control boxes crossing approximated circle/capsule boundaries. Require an empty `failures` array. The preview homepage lists cases; all groups except baseline `bandpro` use the profile prefix. The script installs nothing and does not connect to hardware or validate real touch/vibration.

截图必须保留 **Browser simulation / 非真机截图**，圆角、字体与 144px 原生滚轮高度均为近似。`npm run build` 是公共调试签名检查，不能作为交付正式包。正式构建按 [签名流程](development.md#manual-signed-release-build) 使用原签名身份；新商店版本需先递增源码版本，再核对证书和 SHA-256，禁止修改已签名 RPK。

Keep **Browser simulation / 非真机截图** visible. Corners, fonts and the 144px native picker are approximations. `npm run build` uses a public debug signature, not a deliverable release. Follow the [signing workflow](development.md#manual-signed-release-build), increment source versions for a new store update, then verify certificate and SHA-256. Never modify a signed RPK.

各型号验收必须包括：安装/覆盖升级、启动退出、中英文四页面和引导、滚轮 050/250、击拍和 6/8、长/短/无振动与闪烁、配置保存、常亮与前台暗屏、隐藏停止、连续练习节拍及耗电/发热。记录型号、地区、固件、安装工具、包版本；不采集个人标识或密钥。

Hardware acceptance per model must cover installation/upgrade, startup/exit, bilingual pages/onboarding, picker bounds, Tap Tempo/6/8, vibration modes/flash, persistence, screen-on/foreground dark, stop-on-hide, sustained timing and battery/heat. Record model, region, firmware, installer and package versions without identifiers or keys.

## 本轮复验 / Revalidation

按用户明确要求，本轮使用 0.6.0 / versionCode 23，从源码正式签名构建，不修改旧 RPK，也不因重复构建或纯布局适配自动递增版本。交付必须核对包内版本、原签名证书身份及哈希，核验新包后清理过时本地交付，避免混用。已发布 code 23 的设备可能无法收到同 code 更新，提交前需核对平台规则。3 个待平台验证机型不提供未经验证的代用 RPK。

At the owner's explicit request, use 0.6.0 / code 23 for this round and build signed packages from source, never edit old RPKs. Do not automatically bump versions for rebuilds or layout-only work. Verify packaged versions, original certificate identity and hashes before delivery; remove obsolete local deliveries after verifying the new package to prevent confusion. Devices already on code 23 may not receive a same-code update; check platform rules before submission. Do not supply unverified substitute RPKs for the three deferred platforms.

## 资料 / Sources

- [vivo GT 2 official specs](https://www.vivo.com.cn/vivo/param/vivowatchgt2), [BlueOS vibrator](https://developers-watch.vivo.com.cn/api/system/vibrator/), [BlueOS brightness](https://developers-watch.vivo.com.cn/api/system/brightness/).
- [Public cross-vendor resource manifest](https://github.com/Dreamqiucn/way-astrobox/blob/2e0d776/manifest_v2.json): shared REDMI/XRing package and separate vivo production package; not this app's acceptance.

- [AstroBox devices_v2.json](https://github.com/AstralSightStudios/AstroBox-Repo/blob/main/devices_v2.json): device IDs, variants and BES/XRing distinction. It is not app acceptance evidence.
- [Vela 多屏规格 / screen specifications](https://iot.mi.com/vela/quickapp/zh/guide/multi-screens/) and [media queries](https://iot.mi.com/vela/quickapp/zh/guide/framework/style/media-query.html).
- [Band 9 specs](https://www.mi.com/tw/product/xiaomi-smart-band-9/specs/), [Band 11 specs](https://www.mi.com/global/product/xiaomi-smart-band-11/specs/).
- [Watch S4 41mm specs](https://www.mi.com/global/product/xiaomi-watch-s4-41mm/specs/), [Watch S5 41mm specs](https://www.mi.com/global/product/xiaomi-watch-s5-41mm/specs/), [Watch S5 46mm specs](https://www.mi.com/global/product/xiaomi-watch-s5-46mm/specs/).
