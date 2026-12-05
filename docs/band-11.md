# 小米手环 11 / Xiaomi Smart Band 11

## 范围 / Scope

目标为 Xiaomi Smart Band 11 标准版，212 × 520 胶囊屏。`F1F1` 仅按用户提供的设备名称记录，不作为固件、地区或型号识别条件；应用不读取蓝牙名称或设备标识。

The target is the standard Xiaomi Smart Band 11 with a 212 × 520 capsule display. The owner-provided name suffix `F1F1` is not used to infer firmware, region or model. The application does not read Bluetooth names or device identifiers.

## 实现 / Implementation

- 保留 `designWidth: 336`、包名和签名身份；屏幕对应约 336 × 824 逻辑像素。
- 用 Vela 的 `(shape: pill-shaped)` 媒体查询，为四个页面增加上下各 100 逻辑像素留白；暗屏提示避开底部圆弧。放大小字号和首页快捷图标，增加多行说明高度。
- 不改节拍时钟、振动、存储、手势和前台暗屏生命周期，也不新增权限。
- 这是布局准备，不是已验收兼容。不同固件的媒体查询、原生滚轮和安装限制仍需真机确认；不会自动安装或修改固件。

- Keep `designWidth: 336`, package ID and signing identity; the logical display is approximately 336 × 824.
- Use Vela's `(shape: pill-shaped)` query for 100 logical pixels of vertical inset on all four pages. Move dark-mode hints away from the bottom arc, enlarge small labels and quick-action icons, and allow taller multiline descriptions.
- Do not change timing, vibration, storage, gestures or foreground-dark lifecycle; no new permissions.
- This is layout preparation, not accepted device support. Firmware-specific media queries, native pickers and installation restrictions require hardware testing. No automatic installation or firmware changes.

## 验证 / Verification

```bash
npm test
npm run preview
npm run build
```

预览案例：`band11-{index,tempo,rhythm,appearance}-{zh,en}`，以及 `band11-welcome-{zh,en}`、`band11-rhythm-six-{zh,en}`、`band11-dark-zh`、`band11-clamp-low-zh`、`band11-clamp-high-en`。截图必须保留 **Browser simulation / 非真机截图** 标识。预览圆弧和原生滚轮（假设高 144px）均为近似；逻辑尺寸截图不代表物理屏幕上的可读性。

Preview cases are listed above. Keep the **Browser simulation / 非真机截图** label. Capsule arcs and the static native picker (assumed 144px tall) are approximations; logical-size screenshots do not prove physical readability.

`npm run build` 仅做公共调试签名的编译检查，不得交付为正式包。正式交付必须使用现有 GitHub Actions 签名流程并核验证书及哈希；源码尚未发布时不得声称现有下载包已包含本改动。

`npm run build` checks compilation with a public debug signature, not a deliverable release. Use the existing GitHub Actions signing workflow and verify the certificate and hash for delivery. Existing downloads do not contain unpublished source changes.

### 真机待验收 / Pending hardware acceptance

1. 记录实际型号、地区、固件、安装工具版本和测试包版本；不收集 MAC、序列号、密钥。Record model, region, firmware, installer and package versions without identifiers or keys.
2. 用正确正式签名包手动测试安装、启动、退出、覆盖升级与设置保留。Manually test installation, startup, exit, upgrade and preference retention with a correctly signed release.
3. 中英文检查首次引导、四页面、滚轮 050/250 边界、击拍、6/8、保存失败提示及圆弧附近触摸，确认物理屏幕字号可读。Check both languages, onboarding, four pages, picker limits, Tap Tempo, 6/8, error messages, arc-edge touches and physical readability.
4. 低速开始检查长/短/无振动、闪烁、常亮、前台暗屏恢复节拍相位；隐藏或退出应停止。核对连续练习的节拍、耗电与发热。Test vibration modes, flash, screen-on and dark-mode phase retention; hiding/exiting must stop playback. Check timing, battery and heat during a bounded practice session.
5. 验收通过后再更新支持列表。Only mark supported after hardware acceptance. No promise of background or system-screen-off operation.

## 资料 / Sources

- [小米官方规格 / Xiaomi specifications](https://www.mi.com/global/product/xiaomi-smart-band-11/specs/): 212 × 520.
- [Vela 媒体查询 / Media queries](https://iot.mi.com/vela/quickapp/zh/guide/framework/style/media-query.html): `pill-shaped`, logical/dp distinction.
- [社区机型校准记录 / Community calibration](https://github.com/sohamashodiya/miband-dev/tree/main/plugins/miband-dev/data/profiles/band11): third-party observations on firmware 4.100.139, not validation of this app or the owner's firmware.
