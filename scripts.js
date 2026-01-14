const form = document.getElementById("form-contato");


let linhas = "";
form.addEventListener("submit", function (e) {
  e.preventDefault();

  montaLinha();
});

function montaLinha() {
  const inputNome = document.getElementById("nome");
  const inputTelefone = document.getElementById("telefone");
  const corpoTabela = document.querySelector("tbody");
  const novaLinha = document.createElement('tr');
  novaLinha.innerHTML = `
    <td class="col-nome">${inputNome.value}</td>
    <td class="col-tel">${inputTelefone.value}</td>
    <td>
      <button onclick="editarElemento(this)">Editar</button>
      <button onclick="removerElemento(this)">Excluir</button>
    </td>
  `;

  corpoTabela.appendChild(novaLinha);

  inputNome.value = "";
  inputTelefone.value = "";
}



function atualizaTabela() {

  
  const corpoTabela = document.querySelector("tbody");
  corpoTabela.innerHTML = linhas;
}

function removerElemento(botaoClicado) {
  botaoClicado.closest('tr').remove();
    
}

function editarElemento(botao) {
    const linha = botao.closest('tr');
    const tdNome = linha.querySelector('.col-nome');
    const tdTel = linha.querySelector('.col-tel');

    if (botao.innerText === "Editar") {
        const nomeAtual = tdNome.innerText;
        const telAtual = tdTel.innerText;

        tdNome.innerHTML = `<input type="text" value="${nomeAtual}">`;
        tdTel.innerHTML = `<input type="tel" value="${telAtual}">`;

        botao.innerText = "Salvar";
        botao.style.backgroundColor = "#28a745"; // Cor de sucesso/salvar
    } else {
        // Sai do modo de edição: Salva o que está no Input
        const novoNome = tdNome.querySelector('input').value;
        const novoTel = tdTel.querySelector('input').value;

        tdNome.innerText = novoNome;
        tdTel.innerText = novoTel;

        botao.innerText = "Editar";
        botao.style.backgroundColor = ""; // Volta a cor original
    }
}
