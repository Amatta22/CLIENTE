const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoProcesso = document.getElementById("processo");
const lista = document.getElementById("lista");
const campoBusca = document.getElementById("busca");

const CHAVE = "clientes";
let clientes = JSON.parse(localStorage.getItem(CHAVE) || "[]");
let termoBusca = "";

function salvarNoNavegador() {
  localStorage.setItem(CHAVE, JSON.stringify(clientes));
}

function mostrar() {
  lista.innerHTML = "";

  let filtrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(termoBusca.toLowerCase())
  );

  // Ordenar alfabeticamente por nome
  filtrados.sort((a, b) => a.nome.localeCompare(b.nome));

  if (filtrados.length === 0 && termoBusca) {
    lista.innerHTML = "<li style='color: #999; padding: 8px 0;'>Nenhum cliente encontrado.</li>";
    return;
  }

  let letraAnterior = "";

  filtrados.forEach((cliente) => {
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

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", () => {
      clientes = clientes.filter((c) => c.id !== cliente.id);
      salvarNoNavegador();
      mostrar();
    });

    item.append(texto, botaoExcluir);
    lista.append(item);
  });
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const processo = campoProcesso.value.trim();

  clientes.push({ id: Date.now(), nome, processo });

  salvarNoNavegador();
  formulario.reset();
  campoBusca.value = "";
  termoBusca = "";
  mostrar();
});

campoBusca.addEventListener("input", (evento) => {
  termoBusca = evento.target.value;
  mostrar();
});

mostrar();
