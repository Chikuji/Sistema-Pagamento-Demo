const form = document.getElementById('formPagamento');
const corpo = document.getElementById('corpoPagamentos');
const totalValor = document.getElementById('totalValor');

let pagamentos = [];
let total = 0;

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const descricao = document.getElementById('descricao').value.trim();
  const valor = parseFloat(document.getElementById('valor').value);
  const metodo = document.getElementById('metodo').value;

  const pagamento = {
    id: pagamentos.length + 1,
    descricao,
    valor,
    metodo: { pix: 'Pix', cartao: 'Cartão', boleto: 'Boleto' }[metodo],
    status: 'Aprovado',
    data: new Date().toLocaleDateString('pt-BR'),
  };

  pagamentos.push(pagamento);
  total += valor;

  adicionarLinha(pagamento);
  totalValor.textContent = formatarMoeda(total);
  form.reset();
});

function adicionarLinha(p) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${p.id}</td>
    <td>${p.descricao}</td>
    <td>${formatarMoeda(p.valor)}</td>
    <td>${p.metodo}</td>
    <td><span class="badge azul">${p.status}</span></td>
    <td>${p.data}</td>
  `;
  corpo.appendChild(tr);
}

function formatarMoeda(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
