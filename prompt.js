const q = new URLSearchParams(location.search);
const input = document.getElementById('val');
document.getElementById('msg').textContent = q.get('m') || '';
input.value = q.get('d') || '';
input.focus(); input.select();
const ok = () => window.promptApi.submit(input.value);
const cancel = () => window.promptApi.cancel();
document.getElementById('ok').addEventListener('click', ok);
document.getElementById('cancel').addEventListener('click', cancel);
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') ok();
  if (e.key === 'Escape') cancel();
});
