Text Presets
============

This folder contains reusable text style presets for the editor. Each preset includes a default English caption and a style object that can be applied to a Fabric `Textbox`.

Exports
- `TEXT_PRESETS`: Record of all presets (`TextPresetId` → `TextPreset`).
- `applyTextPresetToTextbox(textbox, preset)`: Applies style to an existing textbox without changing selection/canvas.
- `createTextboxFromPreset(canvas, presetId, options?)`: Creates a new textbox on the canvas using the preset and enters edit mode (style is kept when user types).

Usage
```ts
import { TEXT_PRESETS, createTextboxFromPreset, applyTextPresetToTextbox } from '@/lib/presets/textPresets'

// Create a new textbox with Preset A (Meme Classic)
const tb = createTextboxFromPreset(canvas, 'memeClassic')

// Apply a preset to an existing textbox
applyTextPresetToTextbox(tb, TEXT_PRESETS.boldShout)
```

Notes
- Some visual hints (e.g. `borderRadius`) are metadata only — Fabric `Textbox` does not support rounded backgrounds directly.
- `letterSpacing` (px) is converted to Fabric `charSpacing` based on current font size.
- Fonts like "Impact", "Anton", "Nunito", "Anime Ace 2.0", "Smiley Sans", "ZCOOL KuaiLe" should be loaded by the app (via CSS or font loader) for best fidelity. Fallbacks are included.
```
