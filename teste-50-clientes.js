// Script para popular localStorage com 50 clientes de teste
// Execute no console do navegador (F12) ou inclua antes de script.js

const nomes = [
  "João Silva", "Maria Santos", "Pedro Oliveira", "Ana Costa", "Carlos Ferreira",
  "Lucia Martins", "Roberto Alves", "Fernanda Rocha", "Lucas Dias", "Beatriz Gomes",
  "Ricardo Souza", "Camila Ribeiro", "Felipe Monteiro", "Helena Barbosa", "Gustavo Medeiros",
  "Isabela Nunes", "André Pinto", "Juliana Carvalho", "Thiago Lima", "Bruna Marques",
  "Diego Ramos", "Mariana Cruz", "Vitor Fonseca", "Larissa Teixeira", "Matheus Vargas",
  "Sophia Figueira", "Leonardo Matos", "Alicia Morais", "Rafael Coelho", "Gabriela Leite",
  "Renan Vieira", "Patricia Galvão", "Bernardo Esteves", "Vivian Cordeiro", "Samuel Lourenço",
  "Monique Cabral", "Victor Santana", "Adriana Freire", "Arthur Ferraz", "Daniela Menezes",
  "Caio Passos", "Érica Tavares", "Fabio Belluomini", "Graciela Vilaça", "Heitor Pinheiro",
  "Iris Guimarães", "Julio Simonsen", "Kamila Pedrosa", "Leandro Sobral", "Natalia Vergara"
];

const processos = [
  "2024.001", "2024.002", "2024.003", "2024.004", "2024.005",
  "2023.456", "2023.789", "2022.111", "2022.222", "2021.333",
  "CÍV-2024-00001", "CÍV-2024-00002", "TRAB-2024-00001", "ADM-2024-00001", "PENAL-2024-00001",
  "0000001-00.2024", "0000002-00.2024", "0000003-00.2024", "0000004-00.2024", "0000005-00.2024",
  "PROC-24-001", "PROC-24-002", "PROC-23-001", "PROC-23-002", "PROC-22-001",
  "2024/001", "2024/002", "2024/003", "2024/004", "2024/005",
  "RJ-2024-001", "RJ-2024-002", "SP-2024-001", "MG-2024-001", "BA-2024-001",
  "00001.2024", "00002.2024", "00003.2024", "00004.2024", "00005.2024",
  "A-2024-001", "B-2024-001", "C-2024-001", "D-2024-001", "E-2024-001",
  "X2024001", "X2024002", "Y2024001", "Z2024001", "W2024001"
];

function adicionarClientesTeste() {
  let clientes = JSON.parse(localStorage.getItem("clientes") || "[]");

  for (let i = 0; i < 50; i++) {
    const nomeAleatorio = nomes[i % nomes.length];
    const processoAleatorio = processos[i % processos.length];

    clientes.push({
      id: Date.now() + i,
      nome: `${nomeAleatorio} #${i + 1}`,
      processo: `${processoAleatorio}-${String(i + 1).padStart(3, "0")}`
    });
  }

  localStorage.setItem("clientes", JSON.stringify(clientes));
  console.log(`✅ ${clientes.length} clientes salvos no localStorage!`);
  console.log("Recarregue a página para ver.");
}

// Executa automaticamente
adicionarClientesTeste();
