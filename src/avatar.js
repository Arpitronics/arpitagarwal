import { createAvatar } from '@dicebear/core';
import * as robot from '@dicebear/bottts-neutral';
import * as shapes from '@dicebear/shapes';
import * as identicon from '@dicebear/identicon';

const styles = { robot, shapes, identicon };
const backgrounds = ['d8f0e4', 'e9dff8', 'f7dfcb', 'dcebf6'];

export function mountAvatars(container) {
  const seed = container.querySelector('#avatar-seed');
  const style = container.querySelector('#avatar-style');
  const preview = container.querySelector('.avatar-preview img');
  const download = container.querySelector('#avatar-download');
  const roll = container.querySelector('#avatar-roll');

  function update() {
    const name = seed.value.trim() || 'arpitronics';
    const avatar = createAvatar(styles[style.value], {
      seed: name,
      backgroundColor: backgrounds,
      size: 256,
    });
    const avatarUrl = avatar.toDataUri();
    preview.src = avatarUrl;
    download.href = avatarUrl;
  }

  seed.addEventListener('input', update);
  style.addEventListener('change', update);
  roll.addEventListener('click', () => {
    seed.value = `avatar-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`;
    update();
  });
  update();
}
