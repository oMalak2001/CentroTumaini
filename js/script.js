// Efeito de alerta no envio do formulário
const form = document.getElementById('cadastroForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Cadastro enviado com sucesso! Obrigado por se juntar ao Centro Tumaini ☀');
    form.reset();
  });
}
