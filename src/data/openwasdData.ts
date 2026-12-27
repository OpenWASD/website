/**
 * Strongly-typed OpenWASD product & feature data mirroring
 * engine/src/{controllers,model,presets}.rs.
 */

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
