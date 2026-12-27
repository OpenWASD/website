import { useEffect, useState } from 'react';
import type { PlatformId } from './openwasdData';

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
