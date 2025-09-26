// Captura o formulário
const form = document.getElementById("formContato");
const resposta = document.getElementById("resposta");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const nome = document.getElementById("nome").value;
  resposta.textContent = `Valeu, ${nome}! Sua mensagem foi recebida. ⚽`;
  
  form.reset();
});
