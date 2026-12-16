function luminance(hex) {
  const channels = [1, 3, 5].map((start) => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const [red, green, blue] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function mountContrast(container) {
  const text = container.querySelector('#contrast-text');
  const background = container.querySelector('#contrast-background');
  const preview = container.querySelector('.contrast-preview');
  const result = container.querySelector('.contrast-result');

  function update() {
    preview.style.color = text.value;
    preview.style.backgroundColor = background.value;
    const a = luminance(text.value);
    const b = luminance(background.value);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    let rating = 'Below WCAG AA for text.';
    if (ratio >= 4.5) rating = 'Meets WCAG AA for normal and large text.';
    else if (ratio >= 3) rating = 'Meets WCAG AA for large text only.';
    result.textContent = `${ratio.toFixed(2)}:1 · ${rating}`;
  }

  text.addEventListener('input', update);
  background.addEventListener('input', update);
  update();
}
