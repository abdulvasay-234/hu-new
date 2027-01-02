import horizontalColourUrl from '../../../brand-kit-assets/hackunion-horizontal-colour.png';
import horizontalBlackUrl from '../../../brand-kit-assets/hackunion-horizontal-black.png';
import horizontalWhiteUrl from '../../../brand-kit-assets/hackunion-horizontal-white.png';
import stackedColourUrl from '../../../brand-kit-assets/hackunion-stacked-colour.png';
import stackedBlackUrl from '../../../brand-kit-assets/hackunion-stacked-black.png';
import stackedWhiteUrl from '../../../brand-kit-assets/hackunion-stacked-white.png';
import logoArchiveUrl from '../../../brand-kit-assets/hackunion-logos.zip?url';
import openBuildWeekLogoUrl from '../../../brand-kit-assets/openbuildweek-colour.png';
import openBuildWeekArchiveUrl from '../../../brand-kit-assets/obw-logos.zip?url';
import { showToast } from './toasts.js';

const LOGO_FILES = {
  'hackunion-horizontal-colour.png': horizontalColourUrl,
  'hackunion-horizontal-black.png': horizontalBlackUrl,
  'hackunion-horizontal-white.png': horizontalWhiteUrl,
  'hackunion-stacked-colour.png': stackedColourUrl,
  'hackunion-stacked-black.png': stackedBlackUrl,
  'hackunion-stacked-white.png': stackedWhiteUrl
};

const LOGOS = {
  horizontal: {
    colour: 'hackunion-horizontal-colour.png',
    black: 'hackunion-horizontal-black.png',
    white: 'hackunion-horizontal-white.png'
  },
  stacked: {
    colour: 'hackunion-stacked-colour.png',
    black: 'hackunion-stacked-black.png',
    white: 'hackunion-stacked-white.png'
  }
};

const fallbackCopy = (value) => {
  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', 'true');
  area.style.position = 'absolute';
  area.style.left = '-9999px';

  document.body.appendChild(area);
  area.select();

  try {
    const copied = document.execCommand('copy');
    document.body.removeChild(area);
    return copied;
  } catch (_error) {
    document.body.removeChild(area);
    return false;
  }
};

const copyText = async (value) => {
  if (!value) {
    return false;
  }

  if (!navigator.clipboard || !window.isSecureContext) {
    return fallbackCopy(value);
  }

  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch (_error) {
    return fallbackCopy(value);
  }
};

const BREAKS = {
  '': ['Use it like this', 'Original proportions, original colours, room to breathe.'],
  stretch: ['Don’t stretch it', 'Resize from a corner so the width and height scale together.'],
  rotate: ['Don’t tilt it', 'The logo sits level, even on a playful poster.'],
  recolour: ['Don’t recolour it', 'Pick the colour, black or white file instead.'],
  effects: ['Don’t add effects', 'No glows, shadows or outlines.'],
  crop: ['Don’t crop it', 'Show the whole mark and the whole name.'],
  clutter: ['Don’t crowd it', 'Keep clear space around the logo so it can be read.']
};

const initStage = () => {
  const stage = document.querySelector('[data-bk-stage]');
  if (!stage) {
    return;
  }

  const board = stage.querySelector('.bk-board');
  const logo = stage.querySelector('.bk-board__logo');
  const download = stage.querySelector('[data-bk-download]');
  const note = stage.querySelector('[data-bk-note]');
  const selected = (name) => stage.querySelector(`input[name="${name}"]:checked`).value;
  const choose = (name, value) => {
    stage.querySelector(`input[name="${name}"][value="${value}"]`).checked = true;
  };
  const setAssetDownload = (link, url, file) => {
    link.href = url;
    link.setAttribute('download', file);
  };

  const place = () => {
    logo.classList.remove('is-placing');
    void logo.offsetWidth;
    logo.classList.add('is-placing');
  };

  const render = (animate = false) => {
    const lockup = selected('lockup');
    const variant = selected('variant');
    const background = selected('bg');
    const file = LOGOS[lockup][variant];
    const source = LOGO_FILES[file];

    board.dataset.bg = background;
    board.dataset.lockup = lockup;
    logo.src = source;
    logo.alt = `HackUnion ${lockup} ${variant} logo`;
    download.href = source;
    download.setAttribute('download', file);
    stage.querySelector('[data-bk-name]').textContent = file;
    note.textContent = variant === 'white'
      ? 'White logo selected. The preview uses a dark background.'
      : `${variant === 'black' ? 'Black' : 'Full-colour'} logo selected. The preview uses a light background.`;

    if (animate) {
      place();
    }
  };

  stage.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) {
      return;
    }

    const input = event.target;
    const isDark = input.name === 'bg' && ['ink', 'black'].includes(input.value);

    if (input.name === 'bg') {
      if (isDark) {
        choose('variant', 'white');
      } else if (selected('variant') === 'white') {
        choose('variant', 'colour');
      }
    } else if (input.name === 'variant') {
      const darkBackground = ['ink', 'black'].includes(selected('bg'));
      if (input.value === 'white' && !darkBackground) {
        choose('bg', 'ink');
      } else if (input.value !== 'white' && darkBackground) {
        choose('bg', 'ivory');
      }
    } else if (input.name !== 'lockup') {
      return;
    }

    render(true);
  });

  document.querySelectorAll('[data-bk-logo-file]').forEach((link) => {
    const file = link.dataset.bkLogoFile;
    const source = LOGO_FILES[file];
    if (!source) {
      throw new Error(`Unknown HackUnion logo file: ${file}`);
    }
    setAssetDownload(link, source, file);
  });
  document.querySelectorAll('[data-bk-logo-archive]').forEach((link) => {
    setAssetDownload(link, logoArchiveUrl, 'hackunion-logos.zip');
  });

  render();
};

const initOpenBuildWeekAssets = () => {
  const logo = document.querySelector('.bk-obw__logo img');
  if (logo) {
    logo.src = openBuildWeekLogoUrl;
  }

  document.querySelectorAll('[data-bk-obw-logo-download]').forEach((link) => {
    link.href = openBuildWeekLogoUrl;
    link.setAttribute('download', 'openbuildweek-colour.png');
  });

  document.querySelectorAll('[data-bk-obw-archive]').forEach((link) => {
    link.href = openBuildWeekArchiveUrl;
    link.setAttribute('download', 'obw-logos.zip');
  });
};

const initBreaker = () => {
  const test = document.querySelector('.bk-test');
  const buttons = document.querySelectorAll('[data-break]');
  if (!test) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const state = button.dataset.break;
      test.dataset.state = state;
      test.querySelector('[data-bk-verdict]').textContent = BREAKS[state][0];
      test.querySelector('[data-bk-why]').textContent = BREAKS[state][1];
      buttons.forEach((other) => {
        if (other.dataset.break) {
          other.setAttribute('aria-pressed', String(other === button));
        }
      });
    });
  });
};

const initTypeTester = () => {
  const input = document.querySelector('[data-bk-type]');
  const samples = document.querySelectorAll('[data-bk-sample]');

  input?.addEventListener('input', () => {
    const text = input.value.trim() || 'Build night in Hyderabad';
    samples.forEach((sample) => {
      sample.textContent = text;
    });
  });
};

export const initBrandKit = () => {
  initStage();
  initOpenBuildWeekAssets();
  initBreaker();
  initTypeTester();

  const copyButtons = Array.from(document.querySelectorAll('[data-copy-hex]'));

  if (!copyButtons.length) {
    return;
  }

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const hex = button.getAttribute('data-copy-hex');
      const copied = await copyText(hex ?? '');

      if (copied) {
        showToast({
          title: 'Colour copied',
          message: `${hex} copied to clipboard.`,
          tone: 'success',
          duration: 2600
        });
        return;
      }

      showToast({
        title: 'Copy failed',
        message: 'Copying to clipboard is unavailable. Please copy manually.',
        tone: 'warning',
        duration: 3000
      });
    });
  });
};
