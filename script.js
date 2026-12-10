const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoProcesso = document.getElementById("processo");
const lista = document.getElementById("lista");
const campoBusca = document.getElementById("busca");
const paginacao = document.getElementById("paginacao");
const modal = document.getElementById("modal");
const clienteNome = document.getElementById("clienteNome");
const listaTelefones = document.getElementById("listaTelefones");
const listaEnderecos = document.getElementById("listaEnderecos");
const telefoneCampo = document.getElementById("telefoneCampo");
const enderecoCampo = document.getElementById("enderecoCampo");
const adicionarTelefone = document.getElementById("adicionarTelefone");
const adicionarEndereco = document.getElementById("adicionarEndereco");
const fecharModal = document.getElementById("fecharModal");
const fecharSpan = document.querySelector(".fechar");

const CHAVE = "clientes";
const ITENS_POR_PAGINA = 10;
let clientes = JSON.parse(localStorage.getItem(CHAVE) || "[]");
let termoBusca = "";
let paginaAtual = 1;
let clienteAtualModal = null;

function salvarNoNavegador() {
  localStorage.setItem(CHAVE, JSON.stringify(clientes));
}

function abrirModal(cliente) {
  clienteAtualModal = cliente;
  clienteNome.textContent = cliente.nome;

  // Inicializar arrays se não existirem
  if (!cliente.telefones) cliente.telefones = [];
  if (!cliente.enderecos) cliente.enderecos = [];

  atualizarListaTelefones();
  atualizarListaEnderecos();

  telefoneCampo.value = "";
  enderecoCampo.value = "";
  modal.style.display = "block";
}

function fecharModalFunc() {
  modal.style.display = "none";
  salvarNoNavegador();
  mostrar();
}

function atualizarListaTelefones() {
  listaTelefones.innerHTML = "";
  if (clienteAtualModal.telefones.length === 0) {
    listaTelefones.innerHTML = "<p style='color: #999;'>Nenhum telefone cadastrado.</p>";
    return;
  }

  clienteAtualModal.telefones.forEach((tel, index) => {
    const item = document.createElement("div");
    item.className = "item-modal";
    item.innerHTML = `
      <span>${tel}</span>
      <button type="button" class="btn-excluir" onclick="excluirTelefone(${index})">Excluir</button>
    `;
    listaTelefones.append(item);
  });
}

function atualizarListaEnderecos() {
  listaEnderecos.innerHTML = "";
  if (clienteAtualModal.enderecos.length === 0) {
    listaEnderecos.innerHTML = "<p style='color: #999;'>Nenhum endereço cadastrado.</p>";
    return;
  }

  clienteAtualModal.enderecos.forEach((end, index) => {
    const item = document.createElement("div");
    item.className = "item-modal";
    item.innerHTML = `
      <span>${end}</span>
      <button type="button" class="btn-excluir" onclick="excluirEndereco(${index})">Excluir</button>
    `;
    listaEnderecos.append(item);
  });
}

function excluirTelefone(index) {
  clienteAtualModal.telefones.splice(index, 1);
  atualizarListaTelefones();
}

function excluirEndereco(index) {
  clienteAtualModal.enderecos.splice(index, 1);
  atualizarListaEnderecos();
}

function mostrar() {
  lista.innerHTML = "";
  paginacao.innerHTML = "";

  let filtrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(termoBusca.toLowerCase())
  );

  // Ordenar alfabeticamente por nome
  filtrados.sort((a, b) => a.nome.localeCompare(b.nome));

  if (filtrados.length === 0 && termoBusca) {
    lista.innerHTML = "<li style='color: #999; padding: 8px 0;'>Nenhum cliente encontrado.</li>";
    return;
  }

  if (filtrados.length === 0) {
    lista.innerHTML = "<li style='color: #999; padding: 8px 0;'>Nenhum cliente cadastrado.</li>";
    return;
  }

  // Calcular paginação
  const totalPaginas = Math.ceil(filtrados.length / ITENS_POR_PAGINA);
  if (paginaAtual > totalPaginas) paginaAtual = totalPaginas;

  const inicio = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const fim = inicio + ITENS_POR_PAGINA;
  const paginados = filtrados.slice(inicio, fim);

  let letraAnterior = "";

  paginados.forEach((cliente) => {
    const primeiraLetra = cliente.nome.charAt(0).toUpperCase();

    // Adicionar separador de letra se mudar
    if (primeiraLetra !== letraAnterior) {
      letraAnterior = primeiraLetra;
      const separador = document.createElement("li");
      separador.style.cssText = "background: #f0f0f0; font-weight: bold; padding: 12px 0 4px 0; margin-top: 8px; border: none; color: #666; font-size: 14px;";
      separador.textContent = primeiraLetra;
      lista.append(separador);
    }

    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `${cliente.nome} — Processo ${cliente.processo}`;

    const botaoDetalhes = document.createElement("button");
    botaoDetalhes.textContent = "📋 Detalhes";
    botaoDetalhes.style.fontSize = "14px";
    botaoDetalhes.addEventListener("click", () => {
      abrirModal(cliente);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", () => {
      clientes = clientes.filter((c) => c.id !== cliente.id);
      salvarNoNavegador();
      paginaAtual = 1;
      mostrar();
    });

    item.append(texto, botaoDetalhes, botaoExcluir);
    lista.append(item);
  });

  // Adicionar controles de paginação
  if (totalPaginas > 1) {
    const botaoAnterior = document.createElement("button");
    botaoAnterior.textContent = "← Anterior";
    botaoAnterior.className = "pag-btn";
    botaoAnterior.disabled = paginaAtual === 1;
    botaoAnterior.addEventListener("click", () => {
      if (paginaAtual > 1) {
        paginaAtual--;
        mostrar();
      }
    });

    const info = document.createElement("span");
    info.className = "pag-info";
    info.textContent = `${paginaAtual} / ${totalPaginas}`;

    const botaoProxima = document.createElement("button");
    botaoProxima.textContent = "Próxima →";
    botaoProxima.className = "pag-btn";
    botaoProxima.disabled = paginaAtual === totalPaginas;
    botaoProxima.addEventListener("click", () => {
      if (paginaAtual < totalPaginas) {
        paginaAtual++;
        mostrar();
      }
    });

    paginacao.append(botaoAnterior, info, botaoProxima);
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const processo = campoProcesso.value.trim();

  clientes.push({ id: Date.now(), nome, processo, telefones: [], enderecos: [] });

  salvarNoNavegador();
  formulario.reset();
  campoBusca.value = "";
  termoBusca = "";
  paginaAtual = 1;
  mostrar();
});

campoBusca.addEventListener("input", (evento) => {
  termoBusca = evento.target.value;
  paginaAtual = 1;
  mostrar();
});

// Event listeners do Modal
fecharSpan.addEventListener("click", fecharModalFunc);
fecharModal.addEventListener("click", fecharModalFunc);

window.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    fecharModalFunc();
  }
});

adicionarTelefone.addEventListener("click", () => {
  const telefone = telefoneCampo.value.trim();
  if (telefone) {
    if (!clienteAtualModal.telefones) clienteAtualModal.telefones = [];
    clienteAtualModal.telefones.push(telefone);
    telefoneCampo.value = "";
    atualizarListaTelefones();
  }
});

adicionarEndereco.addEventListener("click", () => {
  const endereco = enderecoCampo.value.trim();
  if (endereco) {
    if (!clienteAtualModal.enderecos) clienteAtualModal.enderecos = [];
    clienteAtualModal.enderecos.push(endereco);
    enderecoCampo.value = "";
    atualizarListaEnderecos();
  }
});

// Permitir Enter nos campos
telefoneCampo.addEventListener("keypress", (e) => {
  if (e.key === "Enter") adicionarTelefone.click();
});

enderecoCampo.addEventListener("keypress", (e) => {
  if (e.key === "Enter") adicionarEndereco.click();
});

mostrar();
