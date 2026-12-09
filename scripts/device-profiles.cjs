// Layout candidates, not a declaration of hardware compatibility.
const profiles = {
  band9: { width: 192, height: 490, shape: 'pill-shaped', devices: ['xmb9'] },
  band11: { width: 212, height: 520, shape: 'pill-shaped', devices: ['xmb10', 'xmb10nfc', 'xmb11', 'xmb11nfc'] },
  bandpro: { width: 336, height: 480, shape: 'rect', devices: ['xmb9p', 'xmb10p'] },
  watch6: { width: 432, height: 514, shape: 'rect', devices: ['xmrw5', 'xmrw6'] },
  round466: { width: 466, height: 466, shape: 'circle', devices: ['xmws3', 'xmws4', 'xmws441', 'xmws541'] },
  round480: { width: 480, height: 480, shape: 'circle', devices: ['xmws5'] }
}
const deferred = {
  xmws4xring: 'XRing build/runtime acceptance required; do not infer support from screen shape.',
  xmrw5xring: 'XRing build/runtime acceptance required; do not reuse BES package without evidence.',
  vivowgt2: 'BlueOS port and separate build required: vibrator/brightness APIs differ from Vela. Do not deliver the Xiaomi RPK as a verified vivo package.'
}
module.exports = { profiles, deferred }
