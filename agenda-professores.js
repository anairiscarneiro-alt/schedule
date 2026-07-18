/* ==========================================================================
   MERIDIAN — Agendamento de aulas
   JavaScript puro, mínimo — a página é majoritariamente estática.
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);

  // Ano atual no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
