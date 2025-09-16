const form = document.getElementById('form-contato');
const lista = document.getElementById('lista-contatos');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;

  const novaLinha = document.createElement('tr');
  novaLinha.innerHTML = `<td>${nome}</td><td>${telefone}</td>`;

  lista.appendChild(novaLinha);

  form.reset();
});
