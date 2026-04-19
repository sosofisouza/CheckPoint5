// =====================
// MODAL.JS - Abertura e fechamento do modal de Pokémon
// =====================

// Seleciona elementos do modal
const modal = document.getElementById('pokemon-modal');
const modalOverlay = modal.querySelector('.modal__overlay');
const modalClose = modal.querySelector('.modal__close');

// Preenche o modal com os dados do pokémon
function openModal(pokemon) {
  // TODO: preencher campos do modal com dados do pokemon
  // TODO: exibir modal (aria-hidden="false")
}

// Fecha o modal
function closeModal() {
  // TODO: ocultar modal (aria-hidden="true")
  // TODO: limpar campos
}

// Fecha ao clicar no overlay
modalOverlay.addEventListener('click', closeModal);

// Fecha ao clicar no botão X
modalClose.addEventListener('click', closeModal);

// Fecha ao pressionar ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // TODO
  }
});
