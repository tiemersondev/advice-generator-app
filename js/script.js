// =========================================================
// Advice Generator App
// =========================================================

const API_URL = 'https://api.adviceslip.com/advice';

// Seletores de elementos da interface
const adviceIdEl = document.querySelector('.advice-card__id');
const adviceTextEl = document.querySelector('.advice-card__text');
const statusEl = document.querySelector('.advice-card__status');
const diceButtonEl = document.querySelector('.advice-card__dice-button');

/**
 * Atualiza o estado de loading da interface.
 * Desabilita o botão e exibe uma mensagem.
 */
function setLoadingState(isLoading) {
  if (!diceButtonEl || !statusEl) return;

  if (isLoading) {
    diceButtonEl.setAttribute('disabled', 'true');
    statusEl.textContent = 'Loading new advice...';
  } else {
    diceButtonEl.removeAttribute('disabled');
    statusEl.textContent = '';
  }
}

/**
 * Mostra uma mensagem de erro amigável ao usuário.
 */
function showError(message) {
  if (!statusEl) return;
  statusEl.textContent = message;
}

/**
 * Remove a mensagem de erro/estado.
 */
function clearError() {
  if (!statusEl) return;
  statusEl.textContent = '';
}

/**
 * Atualiza o card com o novo conselho.
 */
function updateAdviceOnUI(id, text) {
  if (adviceIdEl) {
    adviceIdEl.textContent = `#${id}`;
  }

  if (adviceTextEl) {
    adviceTextEl.textContent = `“${text}”`;
  }
}

/**
 * Faz a chamada à API Advice Slip.
 * Usa cache: "no-cache" pois a API costuma cachear agressivamente.
 */
async function fetchAdvice() {
  setLoadingState(true);
  clearError();

  try {
    const response = await fetch(`${API_URL}?timestamp=${Date.now()}`, {
      cache: 'no-cache'
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (!data || !data.slip) {
      throw new Error('Invalid response from API');
    }

    const { id, advice } = data.slip;
    updateAdviceOnUI(id, advice);
  } catch (error) {
    console.error('Error fetching advice:', error);
    showError('Unable to load new advice. Please try again.');
  } finally {
    setLoadingState(false);
  }
}

/**
 * Inicializa o app:
 * - adiciona listener ao botão
 * - carrega um conselho inicial
 */
function initAdviceApp() {
  if (!diceButtonEl) {
    console.error('Dice button not found in DOM.');
    return;
  }

  diceButtonEl.addEventListener('click', () => {
    fetchAdvice();
  });

  // Carrega um conselho inicial ao abrir a página
  fetchAdvice();
}

// DOMContentLoaded garante que os elementos existam
document.addEventListener('DOMContentLoaded', initAdviceApp);