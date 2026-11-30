const steps = document.querySelectorAll('[data-step]');
for (const button of steps) {
  button.addEventListener('click', () => {
    for (const step of steps) {
      const active = step === button;
      step.setAttribute('aria-pressed', String(active));
      document.getElementById(step.dataset.step).hidden = !active;
    }
  });
}
const cases = {
  fixture: ['Seed 42 · 8 trials · 7,500 fault bps · 3,000 recovery bps', '7', '4', '6',
    'One retry per fault reduced modeled impact by 3 node-trials at a cost of 6 extra attempts.'],
  maximum: ['Seed 42 · 500 nodes · 2,000 edges · 10,000 trials · 10,000 fault bps · 0 recovery bps',
    '5,000,000', '5,000,000', '10,000', 'Retry-once added 10,000 attempts. Both policies produced the same modeled impact.']
};
document.getElementById('scenario').addEventListener('change', event => {
  const result = cases[event.target.value];
  const fields = ['scenario-info', 'baseline', 'retry', 'attempts', 'interpretation'];
  fields.forEach((field, index) => { document.getElementById(field).textContent = result[index]; });
});
