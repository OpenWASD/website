import { useEffect, useState } from 'react';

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

export const OPENWASD_RELEASES_URL = 'https://github.com/OpenWASD/openwasd/releases';
export const OPENWASD_LATEST_RELEASE_URL = 'https://github.com/OpenWASD/openwasd/releases/latest';
const LATEST_RELEASE_API_URL = 'https://api.github.com/repos/OpenWASD/openwasd/releases/latest';
const LATEST_DOWNLOAD_BASE = 'https://github.com/OpenWASD/openwasd/releases/latest/download';

export interface ReleaseDownloadFile {
  filename: string;
  label: string;
  shortLabel: string;
  note: string;
  url: string;
  fallbackSizeMb: string;
}

export interface OsReleaseDownloadSpec {
  id: PlatformId;
  osName: string;
  subtitle: string;
  primary: ReleaseDownloadFile;
  secondary?: ReleaseDownloadFile;
}

export const OS_RELEASE_DOWNLOADS: Record<PlatformId, OsReleaseDownloadSpec> = {
  windows: {
    id: 'windows',
    osName: 'Windows 10 / 11',
    subtitle: 'x64 · Includes Rust engine & Flutter UI',
    primary: {
      filename: 'OpenWASD-Setup-x64.exe',
      label: 'Download Installer (.exe)',
      shortLabel: 'Installer (.exe)',
      note: 'Recommended — Start Menu shortcuts + automatic ViGEmBus setup',
      url: `${LATEST_DOWNLOAD_BASE}/OpenWASD-Setup-x64.exe`,
      fallbackSizeMb: '11.4 MB',
    },
    secondary: {
      filename: 'OpenWASD-Windows-x64.zip',
      label: 'Portable ZIP (.zip)',
      shortLabel: 'Portable (.zip)',
      note: 'Unzip anywhere and launch openwasd_app.exe',
      url: `${LATEST_DOWNLOAD_BASE}/OpenWASD-Windows-x64.zip`,
      fallbackSizeMb: '12.9 MB',
    },
  },
  macos: {
    id: 'macos',
    osName: 'macOS',
    subtitle: 'Universal app bundle · No Rust or Flutter required',
    primary: {
      filename: 'OpenWASD-macOS.zip',
      label: 'Download for macOS (.zip)',
      shortLabel: 'App Bundle (.zip)',
      note: 'Unzip and launch openwasd_app.app',
      url: `${LATEST_DOWNLOAD_BASE}/OpenWASD-macOS.zip`,
      fallbackSizeMb: '20.1 MB',
    },
  },
  linux: {
    id: 'linux',
    osName: 'Linux (x64)',
    subtitle: 'GTK bundle · Includes 99-openwasd.rules',
    primary: {
      filename: 'OpenWASD-Linux-x64.tar.gz',
      label: 'Download for Linux (.tar.gz)',
      shortLabel: 'Archive (.tar.gz)',
      note: 'Extract bundle and install included udev rules for /dev/uinput',
      url: `${LATEST_DOWNLOAD_BASE}/OpenWASD-Linux-x64.tar.gz`,
      fallbackSizeMb: '10.5 MB',
    },
  },
};

export const OS_RELEASE_LIST: readonly OsReleaseDownloadSpec[] = [
  OS_RELEASE_DOWNLOADS.windows,
  OS_RELEASE_DOWNLOADS.macos,
  OS_RELEASE_DOWNLOADS.linux,
];

export interface LatestReleaseInfo {
  tagName: string;
  releaseUrl: string;
  assetSizes: Record<string, string>;
}

const FALLBACK_RELEASE_INFO: LatestReleaseInfo = {
  tagName: 'v0.1.1',
  releaseUrl: OPENWASD_LATEST_RELEASE_URL,
  assetSizes: {
    'OpenWASD-Setup-x64.exe': '11.4 MB',
    'OpenWASD-Windows-x64.zip': '12.9 MB',
    'OpenWASD-macOS.zip': '20.1 MB',
    'OpenWASD-Linux-x64.tar.gz': '10.5 MB',
  },
};

export function detectVisitorOs(): PlatformId {
  if (typeof navigator === 'undefined') {
    return 'windows';
  }
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac os') || ua.includes('macintosh')) {
    return 'macos';
  }
  if (ua.includes('linux') && !ua.includes('android')) {
    return 'linux';
  }
  return 'windows';
}

function formatBytesToMb(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

interface GitHubReleaseApiResponse {
  tag_name?: string;
  html_url?: string;
  assets?: Array<{
    name?: string;
    size?: number;
  }>;
}

export function useLatestRelease(): LatestReleaseInfo {
  const [release, setRelease] = useState<LatestReleaseInfo>(FALLBACK_RELEASE_INFO);

  useEffect(() => {
    const controller = new AbortController();

    fetch(LATEST_RELEASE_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? (res.json() as Promise<GitHubReleaseApiResponse>) : null))
      .then((data) => {
        if (!data || typeof data.tag_name !== 'string') return;
        const sizes: Record<string, string> = { ...FALLBACK_RELEASE_INFO.assetSizes };
        if (Array.isArray(data.assets)) {
          for (const asset of data.assets) {
            if (typeof asset.name === 'string' && typeof asset.size === 'number') {
              sizes[asset.name] = formatBytesToMb(asset.size);
            }
          }
        }
        setRelease({
          tagName: data.tag_name,
          releaseUrl:
            typeof data.html_url === 'string' ? data.html_url : OPENWASD_LATEST_RELEASE_URL,
          assetSizes: sizes,
        });
      })
      .catch(() => {
        // Silent fallback: permanent /releases/latest/download/* URLs always work offline/rate-limited.
      });

    return () => controller.abort();
  }, []);

  return release;
}
