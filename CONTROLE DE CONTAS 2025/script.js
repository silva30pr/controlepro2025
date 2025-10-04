const form = document.getElementById('conta-form');
const contasList = document.getElementById('contas');
const toggleThemeBtn = document.getElementById('toggle-theme');

window.addEventListener('load', () => {
  atualizarLista();
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const valor = document.getElementById('valor').value;
  const data = document.getElementById('data').value;
  const categoria = document.getElementById('categoria').value || 'Sem categoria';

  const conta = {
    nome,
    valor: parseFloat(valor).toFixed(2),
    data: new Date(data).toLocaleDateString('pt-BR'),
    categoria
  };

  const contas = JSON.parse(localStorage.getItem('contas')) || [];
  contas.push(conta);
  localStorage.setItem('contas', JSON.stringify(contas));

  atualizarLista();
  form.reset();
});

toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

function adicionarContaNaLista(conta, index) {
  const li = document.createElement('li');
  li.innerHTML = `<span><i class="fas fa-file-invoice-dollar icon"></i>${conta.nome} - R$${conta.valor} - ${conta.data} - ${conta.categoria}</span>
    <button class="delete-btn" onclick="removerConta(${index})"><i class="fas fa-trash-alt"></i></button>`;
  contasList.appendChild(li);
}

function removerConta(index) {
  const contas = JSON.parse(localStorage.getItem('contas')) || [];
  contas.splice(index, 1);
  localStorage.setItem('contas', JSON.stringify(contas));
  atualizarLista();
}

function resetarContas() {
  localStorage.removeItem('contas');
  atualizarLista();
}

function atualizarLista() {
  contasList.innerHTML = '';
  const contas = JSON.parse(localStorage.getItem('contas')) || [];
  contas.forEach((conta, index) => adicionarContaNaLista(conta, index));
}
