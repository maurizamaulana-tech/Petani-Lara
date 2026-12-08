document.addEventListener('change', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.matches('[data-image-preview]')) return;
  const file = input.files?.[0];
  const target = document.querySelector(input.dataset.imagePreview);
  if (!file || !target) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 6 * 1024 * 1024) {
    window.alert('Gunakan foto JPG, PNG, atau WebP dengan ukuran maksimal 6 MB.');
    input.value = '';
    return;
  }
  const url = URL.createObjectURL(file);
  target.src = url;
  target.hidden = false;
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-confirm]');
  if (button && !window.confirm(button.dataset.confirm || 'Lanjutkan tindakan ini?')) event.preventDefault();
});
