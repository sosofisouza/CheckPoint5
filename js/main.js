// =====================
// MAIN.JS - Inicialização e comportamentos globais
// =====================

// Navbar fixa com scroll suave
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  // TODO: adicionar/remover classe de scroll na navbar
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  populateSelects(); // cartas.js
  renderPokemons(pokemonsData); // pokemons.js
});
