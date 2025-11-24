// --- Lógica de Layout (Mantida do seu código original) ---
function ajustarLayout() {
  const container = document.querySelector('.container');
  const h1 = document.querySelector('h1');
  const inputs = document.querySelectorAll('input');
  const btns = document.querySelectorAll('.btn');

  if (window.innerWidth < 360) {
    container.style.padding = '12px';
    if(h1) h1.style.fontSize = '20px';
    inputs.forEach(input => input.style.padding = '10px');
    btns.forEach(btn => btn.style.padding = '10px');
  } else {
    container.style.padding = '24px';
    if(h1) h1.style.fontSize = '24px';
    inputs.forEach(input => input.style.padding = '12px');
    btns.forEach(btn => btn.style.padding = '12px 14px');
  }
}

window.addEventListener('load', ajustarLayout);
window.addEventListener('resize', ajustarLayout);

// --- Lógica de Login e Tela de Bem-Vindo ---

document.addEventListener('DOMContentLoaded', () => {
  const btnEntrar = document.getElementById('btn-entrar');
  const emailInput = document.getElementById('email');
  const senhaInput = document.getElementById('senha');
  const loginScreen = document.getElementById('login-screen');
  const welcomeScreen = document.getElementById('welcome-screen');
  const errorMsg = document.getElementById('login-error');
  const userGreeting = document.getElementById('user-greeting');

  btnEntrar.addEventListener('click', (e) => {
    e.preventDefault(); // Previne comportamento padrão se estivesse num form

    const email = emailInput.value;
    const senha = senhaInput.value;

    // Validação simples (apenas checa se não está vazio)
    // Você pode adicionar lógica real de autenticação aqui
    if (email.trim() !== "" && senha.trim().length >= 6) {
      
      // Simula um tempo de processamento (opcional, para UX)
      btnEntrar.innerHTML = '<span class="spinner"></span> Entrando...';
      btnEntrar.disabled = true;

      setTimeout(() => {
        // Oculta tela de login
        loginScreen.classList.add('hidden');
        
        // Mostra tela de bem-vindo
        welcomeScreen.classList.remove('hidden');
        
        // Personaliza a mensagem com o email do usuário
        userGreeting.textContent = `Olá, ${email}`;
      }, 1000); // Espera 1 segundo para trocar a tela

    } else {
      // Mostra erro
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Preencha o e-mail e uma senha com no mínimo 6 caracteres.';
      
      // Adiciona classe de erro visual nos inputs
      emailInput.classList.add('input-error');
      senhaInput.classList.add('input-error');
      
      // Remove o erro visual após 2 segundos
      setTimeout(() => {
        emailInput.classList.remove('input-error');
        senhaInput.classList.remove('input-error');
      }, 2000);
    }
  });
});