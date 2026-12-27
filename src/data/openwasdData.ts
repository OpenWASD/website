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
