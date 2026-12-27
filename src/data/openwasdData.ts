/**
 * Strongly-typed OpenWASD product & feature data mirroring
 * engine/src/{controllers,model,presets}.rs.
 */

export interface ControllerSpec {
  id: string;
  name: string;
  tag: string;
  sub: string;
  vidPid: string;
  decoder: string;
  extras: string;
}

export type ControlId =
  | 'Assistant'
  | 'Capture'
  | 'Guide'
  | 'Back'
  | 'Start'
  | 'South'
  | 'East'
  | 'West'
  | 'North'
  | 'LeftBumper'
  | 'RightBumper'
  | 'LeftTrigger'
  | 'RightTrigger'
  | 'LeftStick'
  | 'RightStick'
  | 'Dpad'
  | 'Paddle1'
  | 'Paddle2';

export type ShiftLayerIndex = 0 | 1 | 2 | 3;

export interface ControlMeta {
  name: string;
  hw: string;
}

export interface ControlBindingInfo {
  activator: string;
  output: string;
  notes: string;
  frame: string;
}

export interface ShiftLayerSpec {
  index: ShiftLayerIndex;
  shortLabel: string;
  name: string;
  bindings: Record<ControlId, ControlBindingInfo>;
}

export interface PresetHighlight {
  k: string;
  v: string;
}

export interface PresetProfileSpec {
  id: string;
  name: string;
  target: string;
  targetLabel: string;
  desc: string;
  highlights: PresetHighlight[];
  json: Record<string, unknown>;
}

export type PlatformId = 'windows' | 'linux' | 'macos';

export interface PlatformStep {
  title: string;
  description: string;
}

export interface PlatformGuide {
  id: PlatformId;
  tabLabel: string;
  terminalTitle: string;
  steps: PlatformStep[];
  commands: Array<{ text: string; kind?: 'comment' | 'accent' | 'plain' }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTROLLERS: readonly ControllerSpec[] = [
  {
    id: 'stadia',
    name: 'Google Stadia Controller',
    tag: 'RAW HID',
    sub: 'USB-C & Bluetooth LE with full bonus buttons & rumble.',
    vidPid: '18D1:9400 · USB & BLE',
    decoder: 'Dedicated Raw HID Report 0x03 + Dual-Motor Rumble 0x05',
    extras: 'Assistant, Capture, Stadia Guide, Analog LT/RT',
  },
  {
    id: 'dualsense',
    name: 'Sony DualSense & Edge',
    tag: 'RAW HID',
    sub: 'USB (0x01) & Bluetooth Extended (0x31) native parsing.',
    vidPid: '054C:0CE6 / 0DF2',
    decoder: 'Dedicated DualSense HID Decoder (USB + BT 0x31)',
    extras: 'Touchpad Click, Create (Capture), Mic Mute (Assistant)',
  },
  {
    id: 'ds4',
    name: 'Sony DualShock 4',
    tag: 'RAW HID',
    sub: 'v1 & v2 wired and wireless reports with Touchpad support.',
    vidPid: '054C:05C4 / 09CC',
    decoder: 'Dedicated DS4 HID Decoder (USB 0x01 + BT 0x11)',
    extras: 'Touchpad Click, Share, Options, PS Guide',
  },
  {
    id: 'switch',
    name: 'Nintendo Switch Pro / Joy-Con',
    tag: 'AUTO VID/PID',
    sub: 'Zero-config identification with Xbox or DS4 layout normalization.',
    vidPid: '057E:2009 / 2006 / 2007',
    decoder: 'VID/PID Auto-Identify + gilrs (Win/Mac) / evdev (Linux)',
    extras: 'Capture Button, Home, Remappable A/B/X/Y Layout',
  },
  {
    id: 'steam',
    name: 'Valve Steam Controller',
    tag: 'AUTO VID/PID',
    sub: 'Wired & wireless dongle detection with KB/Mouse couch preset.',
    vidPid: '28DE:1102 / 1142',
    decoder: 'VID/PID Auto-Identify + Universal Gamepad Fallback',
    extras: 'Rear Grips (Paddle1 / Paddle2), Precision Mouse Mode',
  },
  {
    id: 'xbox',
    name: 'Xbox & XInput Gamepads',
    tag: 'NATIVE',
    sub: 'Full stick tuning, hair-triggers, shift layers, & rumble passthrough.',
    vidPid: '045E:* · USB & BT',
    decoder: 'gilrs / evdev + ViGEmBus / uinput Virtual Remap',
    extras: 'Rear Paddles (Paddle1–4), Hair-Triggers, Turbo & Macros',
  },
  {
    id: '8bitdo',
    name: '8BitDo & Generic HID',
    tag: 'UNIVERSAL',
    sub: 'Any DirectInput, XInput, Bluetooth, or USB HID gamepad.',
    vidPid: '2DC8:* & Any HID',
    decoder: 'Universal gilrs (Windows/macOS) + Native evdev (Linux)',
    extras: 'Full Button, Stick Curve, Trigger, & Shift Layer Support',
  },
  {
    id: 'simulated',
    name: 'Built-in Simulated Pad',
    tag: 'TEST PAD',
    sub: 'Virtual Stadia device built directly into openwasd-engine.',
    vidPid: 'Simulated · Zero Hardware',
    decoder: 'In-Engine SetSimulatedInput WebSocket Telemetry',
    extras: 'Test Shift Layers, Curves, & Macros Without a Controller',
  },
];

export const CONTROL_META: Record<ControlId, ControlMeta> = {
  Assistant: {
    name: 'Assistant Button',
    hw: 'LogicalButton::Assistant · Stadia / DualSense Mute',
  },
  Capture: {
    name: 'Capture Button',
    hw: 'LogicalButton::Capture · Stadia / Switch / DualSense Create',
  },
  Guide: {
    name: 'Guide / Home Button',
    hw: 'LogicalButton::Guide · Stadia / Xbox / PS / Home',
  },
  Back: {
    name: 'Back / Options (···)',
    hw: 'LogicalButton::Back · View / Share / Minus',
  },
  Start: {
    name: 'Start / Menu (≡)',
    hw: 'LogicalButton::Start · Menu / Options / Plus',
  },
  South: {
    name: 'South Face Button (A / Cross)',
    hw: 'LogicalButton::South',
  },
  East: {
    name: 'East Face Button (B / Circle)',
    hw: 'LogicalButton::East',
  },
  West: {
    name: 'West Face Button (X / Square)',
    hw: 'LogicalButton::West',
  },
  North: {
    name: 'North Face Button (Y / Triangle)',
    hw: 'LogicalButton::North',
  },
  LeftBumper: {
    name: 'Left Bumper (LB / L1)',
    hw: 'LogicalButton::LeftBumper',
  },
  RightBumper: {
    name: 'Right Bumper (RB / R1)',
    hw: 'LogicalButton::RightBumper',
  },
  LeftTrigger: {
    name: 'Left Analog Trigger (LT / L2)',
    hw: 'LogicalAxis::LeftTrigger · 0.0 ..= 1.0',
  },
  RightTrigger: {
    name: 'Right Analog Trigger (RT / R2)',
    hw: 'LogicalAxis::RightTrigger · 0.0 ..= 1.0',
  },
  LeftStick: {
    name: 'Left Analog Stick (LS / L3)',
    hw: 'LeftStickX / LeftStickY + LogicalButton::LeftStick',
  },
  RightStick: {
    name: 'Right Analog Stick (RS / R3)',
    hw: 'RightStickX / RightStickY + LogicalButton::RightStick',
  },
  Dpad: {
    name: '8-Way D-Pad Hat',
    hw: 'DpadUp / DpadDown / DpadLeft / DpadRight',
  },
  Paddle1: {
    name: 'Rear Grip Paddle 1',
    hw: 'LogicalButton::Paddle1 · Elite / Steam Left Grip',
  },
  Paddle2: {
    name: 'Rear Grip Paddle 2',
    hw: 'LogicalButton::Paddle2 · Elite / Steam Right Grip',
  },
};

export const SHIFT_LAYERS: readonly ShiftLayerSpec[] = [
  {
    index: 0,
    shortLabel: 'L0',
    name: 'Main · Xbox 360',
    bindings: {
      Assistant: {
        activator: 'Shift Hold',
        output: 'ShiftLayer { layer: 1, toggle: false }',
        notes:
          'Hold Assistant to temporarily enter Shift Layer 1 (Desktop & Media). Release to return instantly to Xbox 360 controls.',
        frame: 'active_layer: 1, mode: hold_shift',
      },
      Capture: {
        activator: 'Normal',
        output: 'Key { key: F12 }',
        notes:
          'Fires an instant F12 screenshot keypress while the rest of your controller stays mapped to Virtual Xbox 360.',
        frame: 'held_keys: [F12], gamepad_buttons: []',
      },
      Guide: {
        activator: 'Normal',
        output: 'GamepadButton { button: Guide }',
        notes:
          'Emits the native Xbox Guide button for Steam Big Picture or Xbox Game Bar.',
        frame: 'gamepad_buttons: [Guide]',
      },
      Back: {
        activator: 'Normal',
        output: 'GamepadButton { button: Back }',
        notes: 'Maps cleanly to Xbox View / Back button.',
        frame: 'gamepad_buttons: [Back]',
      },
      Start: {
        activator: 'Normal',
        output: 'GamepadButton { button: Start }',
        notes: 'Maps cleanly to Xbox Menu / Start button.',
        frame: 'gamepad_buttons: [Start]',
      },
      South: {
        activator: 'Normal',
        output: 'GamepadButton { button: South (A) }',
        notes:
          'Native XInput A button with zero extra latency through the 125 Hz Rust loop.',
        frame: 'gamepad_buttons: [South]',
      },
      East: {
        activator: 'Normal',
        output: 'GamepadButton { button: East (B) }',
        notes: 'Native XInput B button.',
        frame: 'gamepad_buttons: [East]',
      },
      West: {
        activator: 'Normal',
        output: 'GamepadButton { button: West (X) }',
        notes: 'Native XInput X button.',
        frame: 'gamepad_buttons: [West]',
      },
      North: {
        activator: 'Normal',
        output: 'GamepadButton { button: North (Y) }',
        notes: 'Native XInput Y button.',
        frame: 'gamepad_buttons: [North]',
      },
      LeftBumper: {
        activator: 'Normal',
        output: 'GamepadButton { button: LeftBumper }',
        notes: 'Native XInput LB shoulder button.',
        frame: 'gamepad_buttons: [LeftBumper]',
      },
      RightBumper: {
        activator: 'Normal',
        output: 'GamepadButton { button: RightBumper }',
        notes: 'Native XInput RB shoulder button.',
        frame: 'gamepad_buttons: [RightBumper]',
      },
      LeftTrigger: {
        activator: 'Analog',
        output: 'TriggerOutputMode::LeftTrigger (deadzone: 0.04)',
        notes: 'Full analog pull range (0.0–1.0) forwarded to Virtual Xbox 360 LT.',
        frame: 'left_trigger: 0.84, hair_trigger: false',
      },
      RightTrigger: {
        activator: 'Analog',
        output: 'TriggerOutputMode::RightTrigger (deadzone: 0.04)',
        notes: 'Full analog pull range (0.0–1.0) forwarded to Virtual Xbox 360 RT.',
        frame: 'right_trigger: 0.92, hair_trigger: false',
      },
      LeftStick: {
        activator: 'Analog',
        output: 'StickOutputMode::LeftStick · Linear (dz: 0.08)',
        notes: 'Radial inner deadzone 0.08, outer saturation 0.98, 1.0× sensitivity.',
        frame: 'left_stick_x: 0.62, left_stick_y: 0.44',
      },
      RightStick: {
        activator: 'Analog',
        output: 'StickOutputMode::RightStick · Linear (dz: 0.08)',
        notes:
          'Switch to Layer 2 (FPS Pro) or open the Curve Lab to see Precision aim tuning.',
        frame: 'right_stick_x: -0.31, right_stick_y: 0.18',
      },
      Dpad: {
        activator: 'Normal',
        output: 'GamepadButton { DpadUp / Down / Left / Right }',
        notes: 'Decoded from the 8-way HID hat switch directly to XInput D-Pad bits.',
        frame: 'gamepad_buttons: [DpadUp]',
      },
      Paddle1: {
        activator: 'Custom',
        output: 'Unbound (Ready for Elite / Steam Left Grip)',
        notes:
          'Assign any key, gamepad button, shift modifier, or timed macro to rear grip paddles.',
        frame: 'gamepad_buttons: [] (configurable)',
      },
      Paddle2: {
        activator: 'Custom',
        output: 'Unbound (Ready for Elite / Steam Right Grip)',
        notes: 'Independent rear paddle input supported across all 4 Shift Layers.',
        frame: 'gamepad_buttons: [] (configurable)',
      },
    },
  },
  {
    index: 1,
    shortLabel: 'L1',
    name: 'Desktop & Media Shift',
    bindings: {
      Assistant: {
        activator: 'Active Shift',
        output: 'Active Modifier → Layer 1 (Desktop & Media)',
        notes: 'Holding Assistant activates every desktop binding shown on this layer.',
        frame: 'active_layer: 1',
      },
      Capture: {
        activator: 'Normal',
        output: 'Key { key: F12 }',
        notes: 'Screenshot shortcut remains accessible.',
        frame: 'held_keys: [F12]',
      },
      South: {
        activator: 'Normal',
        output: 'MouseButton { button: Left }',
        notes: 'Left-click desktop windows and game launchers right from your couch.',
        frame: 'held_mouse_buttons: [Left]',
      },
      East: {
        activator: 'Normal',
        output: 'MouseButton { button: Right }',
        notes: 'Right-click context menus.',
        frame: 'held_mouse_buttons: [Right]',
      },
      West: {
        activator: 'Normal',
        output: 'Key { key: Escape }',
        notes: 'Press X to dismiss dialogs or close menus with Escape.',
        frame: 'held_keys: [Escape]',
      },
      North: {
        activator: 'Normal',
        output: 'Key { key: Enter }',
        notes: 'Press Y to confirm dialogs with Enter.',
        frame: 'held_keys: [Enter]',
      },
      LeftBumper: {
        activator: 'Normal',
        output: 'Key { key: VolumeMute }',
        notes: 'Instantly mute or unmute system audio.',
        frame: 'held_keys: [VolumeMute]',
      },
      RightBumper: {
        activator: 'Key Chord',
        output: 'KeyChord { keys: [LeftAlt, Tab] }',
        notes: 'Simultaneous multi-key chord to switch open desktop applications.',
        frame: 'held_keys: [LeftAlt, Tab]',
      },
      Dpad: {
        activator: 'Media Keys',
        output: 'Up: VolumeUp · Down: VolumeDown · Right: Play/Pause',
        notes: 'Built-in media transport and volume keys right on the D-Pad.',
        frame: 'held_keys: [VolumeUp]',
      },
      RightStick: {
        activator: 'Mouse Aim',
        output: 'StickOutputMode::Mouse · Precision (speed: 18.0)',
        notes: 'Precision response curve gives smooth, accurate cursor control on the desktop.',
        frame: 'mouse_delta_x: +6.4, mouse_delta_y: -3.2',
      },
      LeftStick: {
        activator: 'Digital',
        output: 'StickOutputMode::ArrowKeys (threshold: 0.35)',
        notes: 'Navigate lists, browsers, and launchers using keyboard arrow keys.',
        frame: 'held_keys: [ArrowRight]',
      },
      LeftTrigger: {
        activator: 'Mouse',
        output: 'TriggerOutputMode::MouseRight',
        notes: 'Pull LT for Mouse Right Click.',
        frame: 'held_mouse_buttons: [Right]',
      },
      RightTrigger: {
        activator: 'Mouse',
        output: 'TriggerOutputMode::MouseLeft',
        notes: 'Pull RT for Mouse Left Click.',
        frame: 'held_mouse_buttons: [Left]',
      },
      Guide: {
        activator: 'Normal',
        output: 'GamepadButton { button: Guide }',
        notes: 'Pass-through system Guide button.',
        frame: 'gamepad_buttons: [Guide]',
      },
      Back: {
        activator: 'Normal',
        output: 'Key { key: Tab }',
        notes: 'Navigate focus elements on desktop.',
        frame: 'held_keys: [Tab]',
      },
      Start: {
        activator: 'Normal',
        output: 'Key { key: Super }',
        notes: 'Open OS Start / Application launcher.',
        frame: 'held_keys: [Super]',
      },
      Paddle1: {
        activator: 'Mouse',
        output: 'MouseScroll { delta_y: +1 }',
        notes: 'Optional smooth scroll up binding.',
        frame: 'mouse_scroll_y: +1',
      },
      Paddle2: {
        activator: 'Mouse',
        output: 'MouseScroll { delta_y: -1 }',
        notes: 'Optional smooth scroll down binding.',
        frame: 'mouse_scroll_y: -1',
      },
    },
  },
  {
    index: 2,
    shortLabel: 'L2',
    name: 'FPS Pro · Turbo & Combo',
    bindings: {
      RightBumper: {
        activator: 'Turbo · 11 Hz',
        output: 'GamepadButton { RightBumper } · interval_ms: 45',
        notes:
          'Rapid-fire pulse while held (45 ms ON / 45 ms OFF ≈ 11.1 Hz) from OpenWASD’s built-in Competitive FPS preset.',
        frame: 'turbo_pulse: ON (45ms half-cycle, 11.1 Hz)',
      },
      Capture: {
        activator: 'Timed Macro',
        output: 'Macro [ South (60ms + 35ms) → East (80ms) ]',
        notes:
          'Executes a timed Jump + Crouch combo sequence automatically with millisecond-precise hold and release steps.',
        frame: 'macro_step[0]: South 60ms → delay 35ms → East 80ms',
      },
      RightStick: {
        activator: 'Precision Curve',
        output: 'Precision · inner_dz: 0.04 · sens: 1.15×',
        notes:
          'Tight 0.04 deadzone with 0.35t + 0.65t^2.6 precision aim curve for micro-tracking without sacrificing turn speed.',
        frame: 'right_stick_x: 0.24 (curved from 0.42 raw)',
      },
      LeftTrigger: {
        activator: 'Hair-Trigger',
        output: 'LeftTrigger · hair_trigger: true (dz: 0.05)',
        notes: 'Snaps immediately to 100% ADS as soon as the trigger moves past 5% travel.',
        frame: 'left_trigger: 1.00 (INSTANT SNAP @ 0.06 raw)',
      },
      RightTrigger: {
        activator: 'Hair-Trigger',
        output: 'RightTrigger · hair_trigger: true (dz: 0.05)',
        notes: 'Zero-travel digital snap to 100% fire the moment you touch RT.',
        frame: 'right_trigger: 1.00 (INSTANT SNAP @ 0.06 raw)',
      },
      Assistant: {
        activator: 'Shift Hold',
        output: 'ShiftLayer { layer: 1, toggle: false }',
        notes: 'Hold for Desktop & Media controls between matches.',
        frame: 'active_layer: 1',
      },
      South: {
        activator: 'Normal',
        output: 'GamepadButton { South (Jump) }',
        notes: 'Standard low-latency XInput A.',
        frame: 'gamepad_buttons: [South]',
      },
      East: {
        activator: 'Normal',
        output: 'GamepadButton { East (Crouch) }',
        notes: 'Standard low-latency XInput B.',
        frame: 'gamepad_buttons: [East]',
      },
      West: {
        activator: 'Normal',
        output: 'GamepadButton { West (Reload) }',
        notes: 'Standard low-latency XInput X.',
        frame: 'gamepad_buttons: [West]',
      },
      North: {
        activator: 'Normal',
        output: 'GamepadButton { North (Swap) }',
        notes: 'Standard low-latency XInput Y.',
        frame: 'gamepad_buttons: [North]',
      },
      LeftBumper: {
        activator: 'Normal',
        output: 'GamepadButton { LeftBumper }',
        notes: 'Tactical / Grenade shoulder input.',
        frame: 'gamepad_buttons: [LeftBumper]',
      },
      LeftStick: {
        activator: 'Analog',
        output: 'LeftStick · Linear (dz: 0.08)',
        notes: 'Crisp linear movement response.',
        frame: 'left_stick_x: 0.00, left_stick_y: 0.95',
      },
      Dpad: {
        activator: 'Normal',
        output: 'GamepadButton { DpadUp / Down / Left / Right }',
        notes: 'Quick weapon & ping D-Pad controls.',
        frame: 'gamepad_buttons: [DpadRight]',
      },
      Guide: {
        activator: 'Normal',
        output: 'GamepadButton { Guide }',
        notes: 'System overlay trigger.',
        frame: 'gamepad_buttons: [Guide]',
      },
      Back: {
        activator: 'Normal',
        output: 'GamepadButton { Back }',
        notes: 'Match scoreboard.',
        frame: 'gamepad_buttons: [Back]',
      },
      Start: {
        activator: 'Normal',
        output: 'GamepadButton { Start }',
        notes: 'Pause menu.',
        frame: 'gamepad_buttons: [Start]',
      },
      Paddle1: {
        activator: 'Normal',
        output: 'GamepadButton { South (Jump) }',
        notes: 'Keep your thumb on the right stick while jumping with Rear Paddle 1.',
        frame: 'gamepad_buttons: [South]',
      },
      Paddle2: {
        activator: 'Normal',
        output: 'GamepadButton { East (Slide/Crouch) }',
        notes: 'Dedicated slide/crouch binding on Rear Paddle 2.',
        frame: 'gamepad_buttons: [East]',
      },
    },
  },
  {
    index: 3,
    shortLabel: 'L3',
    name: 'WASD + Mouse Couch',
    bindings: {
      LeftStick: {
        activator: 'Toggle Sprint + WASD',
        output: 'StickOutputMode::WasdKeys + L3 Toggle LeftShift',
        notes:
          'Pushes W/A/S/D keys past 0.35 deflection; clicking L3 latches LeftShift ON/OFF for effortless Toggle Sprint.',
        frame: 'held_keys: [W, LeftShift (latched)]',
      },
      RightStick: {
        activator: 'Mouse Aim',
        output: 'StickOutputMode::Mouse · Precision (speed: 20.0)',
        notes: 'Play keyboard-and-mouse-only PC games smoothly from a gamepad.',
        frame: 'mouse_delta_x: +9.2, mouse_delta_y: -1.8',
      },
      LeftTrigger: {
        activator: 'Hair-Trigger',
        output: 'TriggerOutputMode::MouseRight (hair_trigger: true)',
        notes: 'Instant Mouse Right Click for aiming down sights.',
        frame: 'held_mouse_buttons: [Right]',
      },
      RightTrigger: {
        activator: 'Hair-Trigger',
        output: 'TriggerOutputMode::MouseLeft (hair_trigger: true)',
        notes: 'Instant Mouse Left Click for firing.',
        frame: 'held_mouse_buttons: [Left]',
      },
      South: {
        activator: 'Normal',
        output: 'Key { key: Space } (Jump)',
        notes: 'Maps A to Spacebar.',
        frame: 'held_keys: [Space]',
      },
      East: {
        activator: 'Normal',
        output: 'Key { key: LeftCtrl } (Crouch)',
        notes: 'Maps B to Left Ctrl.',
        frame: 'held_keys: [LeftCtrl]',
      },
      West: {
        activator: 'Normal',
        output: 'Key { key: R } (Reload)',
        notes: 'Maps X to R.',
        frame: 'held_keys: [R]',
      },
      North: {
        activator: 'Normal',
        output: 'Key { key: E } (Interact)',
        notes: 'Maps Y to E.',
        frame: 'held_keys: [E]',
      },
      LeftBumper: {
        activator: 'Normal',
        output: 'Key { key: Q } (Ability)',
        notes: 'Maps LB to Q.',
        frame: 'held_keys: [Q]',
      },
      RightBumper: {
        activator: 'Normal',
        output: 'Key { key: F } (Melee)',
        notes: 'Maps RB to F.',
        frame: 'held_keys: [F]',
      },
      Dpad: {
        activator: 'Hotbar 1–4',
        output: 'Up: 1 · Right: 2 · Down: 3 · Left: 4',
        notes: 'Quick weapon & ability slots 1 through 4.',
        frame: 'held_keys: [Num1]',
      },
      Assistant: {
        activator: 'Shift Toggle',
        output: 'ShiftLayer { layer: 1, toggle: true }',
        notes: 'Tap once to toggle Desktop & Media mode ON or OFF.',
        frame: 'active_layer: 1 (toggled)',
      },
      Capture: {
        activator: 'Normal',
        output: 'Key { key: F12 }',
        notes: 'Steam screenshot shortcut.',
        frame: 'held_keys: [F12]',
      },
      Back: {
        activator: 'Normal',
        output: 'Key { key: Tab } (Scoreboard)',
        notes: 'Maps View/Back to Tab.',
        frame: 'held_keys: [Tab]',
      },
      Start: {
        activator: 'Normal',
        output: 'Key { key: Escape } (Menu)',
        notes: 'Maps Start/Menu to Escape.',
        frame: 'held_keys: [Escape]',
      },
      Guide: {
        activator: 'Normal',
        output: 'Key { key: Super }',
        notes: 'OS overlay shortcut.',
        frame: 'held_keys: [Super]',
      },
      Paddle1: {
        activator: 'Toggle',
        output: 'Key { key: LeftShift } (Toggle)',
        notes: 'Latch sprint ON/OFF with Left Rear Grip.',
        frame: 'held_keys: [LeftShift]',
      },
      Paddle2: {
        activator: 'Normal',
        output: 'Key { key: Space }',
        notes: 'Jump on Right Rear Grip.',
        frame: 'held_keys: [Space]',
      },
    },
  },
];

export const PRESETS: readonly PresetProfileSpec[] = [
  {
    id: 'preset-stadia-xbox360',
    name: 'Google Stadia → Xbox 360 (Universal)',
    target: 'hybrid_xbox_kb_mouse',
    targetLabel: 'Hybrid Xbox 360 + KB/M',
    desc: 'Turns a USB or Bluetooth Google Stadia Controller into a native Xbox 360 gamepad while giving Capture and Assistant real desktop utility.',
    highlights: [
      { k: 'Capture Button', v: 'Screenshot (F12)' },
      { k: 'Assistant Button', v: 'Hold → Shift 1 Desktop/Media' },
      { k: 'Device Hiding', v: 'HidHide / EVIOCGRAB Enabled' },
      { k: 'Rumble Passthrough', v: 'Dual-Motor HID 0x05 Enabled' },
    ],
    json: {
      id: 'preset-stadia-xbox360',
      name: 'Google Stadia → Xbox 360 (Universal)',
      target: 'hybrid_xbox_kb_mouse',
      source_hint: 'google_stadia',
      hide_physical_device: true,
      pass_through_rumble: true,
      layers: [
        {
          index: 0,
          name: 'Main (Xbox 360)',
          buttons: {
            assistant: {
              actions: [{ type: 'shift_layer', layer: 1, toggle: false }],
              activator: { mode: 'normal' },
              label: 'Hold: Desktop/Mouse Shift',
            },
            capture: {
              actions: [{ type: 'key', key: 'f12' }],
              activator: { mode: 'normal' },
              label: 'Screenshot (F12)',
            },
          },
        },
      ],
    },
  },
  {
    id: 'preset-universal-ds4',
    name: 'Universal → PlayStation DualShock 4',
    target: 'dual_shock4',
    targetLabel: 'Virtual DualShock 4',
    desc: 'Emulates a Sony DualShock 4 controller for PlayStation Remote Play and PC games with native PlayStation button prompts.',
    highlights: [
      { k: 'Assistant Button', v: 'DS4 Touchpad Click' },
      { k: 'Capture Button', v: 'DS4 Share (Back)' },
      { k: 'Shift Layer 1', v: 'Desktop & Media Shift' },
      { k: 'Rumble Passthrough', v: 'Enabled' },
    ],
    json: {
      id: 'preset-universal-ds4',
      name: 'Universal → PlayStation DualShock 4',
      target: 'dual_shock4',
      source_hint: 'dual_shock4',
      hide_physical_device: true,
      pass_through_rumble: true,
      layers: [
        {
          index: 0,
          name: 'Main (DS4)',
          buttons: {
            assistant: {
              actions: [{ type: 'gamepad_button', button: 'touchpad' }],
            },
            capture: {
              actions: [{ type: 'gamepad_button', button: 'back' }],
            },
          },
        },
      ],
    },
  },
  {
    id: 'preset-steam-kb-mouse',
    name: 'Steam-Style FPS & Desktop (KB + Mouse)',
    target: 'keyboard_mouse',
    targetLabel: 'Keyboard & Mouse',
    desc: 'Maps any gamepad to WASD movement, Precision Mouse aim, Hair-Trigger L/R clicks, and Toggle Sprint for keyboard-only PC titles.',
    highlights: [
      { k: 'Left Stick / L3', v: 'WASD Keys + Toggle LeftShift' },
      { k: 'Right Stick', v: 'Precision Mouse (speed: 20.0)' },
      { k: 'LT / RT Triggers', v: 'Hair-Trigger Mouse R / L Click' },
      { k: 'D-Pad', v: 'Weapon Hotbar Keys 1–4' },
    ],
    json: {
      id: 'preset-steam-kb-mouse',
      name: 'Steam-Style FPS & Desktop (KB + Mouse)',
      target: 'keyboard_mouse',
      source_hint: 'steam_controller',
      hide_physical_device: true,
      pass_through_rumble: false,
      layers: [
        {
          index: 0,
          name: 'Main (WASD + Mouse)',
          left_stick: { output_mode: 'wasd_keys', digital_threshold: 0.35 },
          right_stick: {
            output_mode: 'mouse',
            curve: 'precision',
            mouse_speed: 20.0,
          },
          left_trigger: { output_mode: 'mouse_right', hair_trigger: true },
          right_trigger: { output_mode: 'mouse_left', hair_trigger: true },
        },
      ],
    },
  },
  {
    id: 'preset-fps-pro',
    name: 'Competitive FPS (Xbox 360 + Hair Triggers)',
    target: 'xbox360',
    targetLabel: 'Virtual Xbox 360',
    desc: 'Low-deadzone Precision right stick, instant digital hair-triggers, 11 Hz Turbo RB, and a timed Jump + Crouch macro on Capture.',
    highlights: [
      { k: 'Right Stick', v: 'Precision · 0.04 dz · 1.15× sens' },
      { k: 'LT / RT Triggers', v: 'Instant Digital Hair-Trigger (0.05 dz)' },
      { k: 'Right Bumper', v: 'Turbo Rapid Fire (45 ms / 11 Hz)' },
      { k: 'Capture Button', v: 'Timed Jump + Crouch Macro' },
    ],
    json: {
      id: 'preset-fps-pro',
      name: 'Competitive FPS (Xbox 360 + Hair Triggers)',
      target: 'xbox360',
      source_hint: 'xbox',
      hide_physical_device: true,
      pass_through_rumble: true,
      layers: [
        {
          index: 0,
          name: 'Main (FPS Pro)',
          right_stick: {
            inner_deadzone: 0.04,
            curve: 'precision',
            sensitivity: 1.15,
          },
          left_trigger: { deadzone: 0.05, hair_trigger: true },
          right_trigger: { deadzone: 0.05, hair_trigger: true },
          buttons: {
            right_bumper: {
              actions: [{ type: 'gamepad_button', button: 'right_bumper' }],
              activator: { mode: 'turbo', interval_ms: 45 },
            },
            capture: {
              actions: [
                {
                  type: 'macro',
                  steps: [
                    {
                      action: { type: 'gamepad_button', button: 'south' },
                      hold_ms: 60,
                      delay_after_ms: 35,
                    },
                    {
                      action: { type: 'gamepad_button', button: 'east' },
                      hold_ms: 80,
                      delay_after_ms: 0,
                    },
                  ],
                },
              ],
            },
          },
        },
      ],
    },
  },
];

export const PLATFORM_GUIDES: readonly PlatformGuide[] = [
  {
    id: 'windows',
    tabLabel: 'Windows 10 / 11',
    terminalTitle: 'PowerShell · scripts/build-windows.ps1',
    steps: [
      {
        title: 'Install Free Virtual Gamepad Driver (ViGEmBus)',
        description:
          'Download and run the free, open-source signed ViGEmBus installer so Windows games see real Virtual Xbox 360 and DualShock 4 controllers.',
      },
      {
        title: 'Optional: Prevent Double Input with HidHide',
        description:
          'Install HidHide, allow openwasd-engine.exe under Applications, and check your physical gamepad (e.g., Google Stadia Controller) under Devices.',
      },
      {
        title: 'Launch, Select Preset & Click Apply Remap',
        description:
          'Uses HIDAPI + gilrs for input, vigem-client for virtual controllers, and Win32 SendInput for keyboard and mouse synthesis.',
      },
    ],
    commands: [
      { text: '# Clone OpenWASD', kind: 'comment' },
      { text: 'git clone https://github.com/OpenWASD/openwasd.git' },
      { text: 'cd openwasd' },
      { text: '' },
      {
        text: '# Build Rust engine + Flutter desktop app into portable Release bundle',
        kind: 'comment',
      },
      { text: '.\\scripts\\build-windows.ps1', kind: 'accent' },
      { text: '' },
      { text: '# Launch OpenWASD', kind: 'comment' },
      { text: '.\\app\\build\\windows\\x64\\runner\\Release\\openwasd_app.exe' },
    ],
  },
  {
    id: 'linux',
    tabLabel: 'Linux (Kernel uinput)',
    terminalTitle: 'Bash · scripts/build-linux.sh',
    steps: [
      {
        title: 'Zero Third-Party Drivers Required',
        description:
          'Linux includes both evdev (with exclusive EVIOCGRAB physical hiding) and kernel /dev/uinput for Virtual Xbox 360, DS4, and Keyboard/Mouse built straight into the kernel.',
      },
      {
        title: 'Install Included udev Rules',
        description:
          'Copy scripts/99-openwasd.rules for non-root /dev/uinput and Stadia, PlayStation, and Nintendo Switch HID permissions, then join the input group.',
      },
      {
        title: 'Build & Bundle with One Script',
        description:
          './scripts/build-linux.sh compiles both openwasd-engine and the Flutter Linux GTK release bundle together.',
      },
    ],
    commands: [
      {
        text: '# 1. Install udev rules for non-root /dev/uinput & HID access',
        kind: 'comment',
      },
      { text: 'sudo cp scripts/99-openwasd.rules /etc/udev/rules.d/' },
      { text: 'sudo udevadm control --reload-rules && sudo udevadm trigger' },
      { text: 'sudo usermod -aG input "$USER"' },
      { text: '' },
      {
        text: '# 2. Build Rust engine + Flutter Linux release bundle',
        kind: 'comment',
      },
      { text: './scripts/build-linux.sh', kind: 'accent' },
    ],
  },
  {
    id: 'macos',
    tabLabel: 'macOS',
    terminalTitle: 'zsh · scripts/build-macos.sh',
    steps: [
      {
        title: 'Native IOKit HID & CoreGraphics Synthesis',
        description:
          'Reads USB and Bluetooth controllers directly through IOKit HIDAPI and synthesizes keyboard, mouse movement, clicks, and scroll wheel via CoreGraphics CGEvent.',
      },
      {
        title: 'Grant Privacy Permissions',
        description:
          'Enable Accessibility and Input Monitoring for OpenWASD in System Settings → Privacy & Security for Keyboard & Mouse remapping.',
      },
      {
        title: 'Honest Virtual Gamepad Note',
        description:
          'Keyboard & Mouse remapping works natively today; virtual Xbox/DS4 gamepads on macOS additionally require an Apple-signed DriverKit virtual HID extension.',
      },
    ],
    commands: [
      { text: '# Build Rust engine + macOS .app bundle', kind: 'comment' },
      { text: 'git clone https://github.com/OpenWASD/openwasd.git' },
      { text: 'cd openwasd' },
      { text: './scripts/build-macos.sh', kind: 'accent' },
      { text: '' },
      { text: '# Run engine & Flutter unit tests', kind: 'comment' },
      { text: 'cd engine && cargo test && cd ../app && flutter test' },
    ],
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'stadia-bt',
    question:
      'How do I use my Bluetooth Google Stadia Controller as an Xbox 360 controller?',
    answer:
      'Pair your Bluetooth-unlocked Stadia Controller in OS Bluetooth settings (or connect via USB-C), launch OpenWASD, select Google Stadia Controller under Devices, keep the built-in Google Stadia → Xbox 360 (Universal) preset active, and click Apply Remap. All sticks, analog triggers, and dual-motor rumble work natively, while Capture fires F12 and holding Assistant activates the Desktop Mouse & Media shift layer.',
  },
  {
    id: 'windows-drivers',
    question: 'Why do I need ViGEmBus and HidHide on Windows?',
    answer:
      'ViGEmBus is a free, open-source signed Windows driver that lets OpenWASD create genuine Virtual Xbox 360 and DualShock 4 devices recognized by Steam, Game Pass, Epic Games, and emulators. HidHide (also free and open source) hides your physical controller from games while leaving it visible to openwasd-engine.exe, eliminating double-input bugs.',
  },
  {
    id: 'linux-kernel',
    question: 'Does Linux require any third-party driver downloads?',
    answer:
      'No. Linux natively provides both evdev (including exclusive EVIOCGRAB double-input hiding) and /dev/uinput virtual controller/keyboard/mouse creation inside the kernel. Just copy the included scripts/99-openwasd.rules udev file and add your user to the input group once.',
  },
  {
    id: 'virtual-test-pad',
    question:
      'Can I test my shift layers and macros without plugging in a gamepad?',
    answer:
      'Yes. OpenWASD includes a built-in simulated Stadia controller and an interactive Virtual Test Pad directly inside the app so you can test every button binding, shift layer transition, stick curve, and macro sequence before launching a game.',
  },
  {
    id: 'share-json',
    question:
      'Can I share my profiles with friends on different operating systems?',
    answer:
      'Yes. Every OpenWASD profile is serialized to clean JSON using cross-platform logical button, axis, and key identifiers, so profiles exported on Windows import cleanly on Linux and macOS.',
  },
];
