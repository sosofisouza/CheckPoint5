// =====================
// CARTAS.JS - Formulário e preview da carta
// =====================

// Seleciona elementos do formulário
const btnEnviar = document.getElementById('btn-enviar');
const cartaNome = document.getElementById('carta-nome');
const cartaVida = document.getElementById('carta-vida');
const cartaPokemon = document.getElementById('carta-pokemon');
const cartaAtaque = document.getElementById('carta-ataque');
const cartaCategoria = document.getElementById('carta-categoria');
const cartaResistencia = document.getElementById('carta-resistencia');

// Seleciona elementos do preview
const cartaPreview = document.getElementById('carta-preview');
const previewNome = cartaPreview.querySelector('.carta__preview-nome');
const previewVida = cartaPreview.querySelector('.carta__preview-vida');
const previewImg = cartaPreview.querySelector('.carta__preview-img');
const previewCategoria = cartaPreview.querySelector('.carta__preview-categoria');
const previewAtaque = cartaPreview.querySelector('.carta__preview-ataque');
const previewResistencia = cartaPreview.querySelector('.carta__preview-resistencia');

// Popula os selects com dados dos pokémons
function populateSelects() {
  // TODO: percorrer pokemonsData e criar <option> para cada
}

// Atualiza o preview da carta com os dados do formulário
function updateCardPreview() {
  // TODO: preencher elementos do preview com os valores dos inputs
}

// Valida os campos do formulário
function validateForm() {
  // TODO: verificar se campos obrigatórios estão preenchidos
}

// Envia o formulário e exibe na carta
btnEnviar.addEventListener('click', () => {
  // TODO: validar e chamar updateCardPreview()
});
