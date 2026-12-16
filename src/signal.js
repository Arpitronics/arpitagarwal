const waves = {
  sine: (cycle) => Math.sin(cycle * 2 * Math.PI),
  square: (cycle) => (cycle % 1 < 0.5 ? 1 : -1),
  triangle: (cycle) => 1 - 4 * Math.abs(((cycle + 0.25) % 1) - 0.5),
  sawtooth: (cycle) => 2 * (cycle % 1) - 1,
};

export function drawSignal(canvas, { type = 'sine', frequency = 2, amplitude = 0.65 } = {}) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const { width, height } = canvas;
  const center = height / 2;
  context.clearRect(0, 0, width, height);

  context.strokeStyle = '#33554b';
  context.lineWidth = 1;
  context.beginPath();
  for (let column = 1; column < 12; column++) {
    const x = (width * column) / 12;
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let row = 1; row < 6; row++) {
    const y = (height * row) / 6;
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.stroke();

  context.strokeStyle = '#8becb2';
  context.lineWidth = Math.max(3, width / 180);
  context.shadowColor = '#6de3a5';
  context.shadowBlur = 12;
  context.lineJoin = 'round';
  context.beginPath();
  for (let x = 0; x <= width; x++) {
    const cycle = (x / width) * frequency;
    const y = center - waves[type](cycle) * center * amplitude * 0.88;
    if (x === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
  context.shadowBlur = 0;
}

export function mountSignal(container) {
  const canvas = container.querySelector('canvas');
  const type = container.querySelector('#wave-type');
  const frequency = container.querySelector('#wave-frequency');
  const amplitude = container.querySelector('#wave-amplitude');
  const frequencyValue = container.querySelector('#frequency-value');
  const amplitudeValue = container.querySelector('#amplitude-value');

  function update() {
    const frequencyLabel = `${frequency.value} Hz`;
    const amplitudeLabel = `${amplitude.value}%`;
    frequencyValue.value = frequencyLabel;
    amplitudeValue.value = amplitudeLabel;
    canvas.setAttribute('aria-label', `${type.selectedOptions[0].text} wave at ${frequencyLabel} and ${amplitudeLabel} amplitude`);
    drawSignal(canvas, {
      type: type.value,
      frequency: Number(frequency.value),
      amplitude: Number(amplitude.value) / 100,
    });
  }

  type.addEventListener('change', update);
  frequency.addEventListener('input', update);
  amplitude.addEventListener('input', update);
  update();
}
