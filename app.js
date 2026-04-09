// Seletores
const input = document.querySelector("input");
const botaoAdicionar = document.querySelector("button");
const lista = document.querySelector("ul");
const botaoTema = document.querySelector(".tema");

// Carregar tarefas salvas
document.addEventListener("DOMContentLoaded", carregarTarefas);

// Adicionar tarefa
botaoAdicionar.addEventListener("click", () => {
    const texto = input.value.trim();

    if (texto !== "") {
        criarTarefa(texto);
        salvarTarefa(texto);
        input.value = "";
    }
});

// Criar elemento da tarefa
function criarTarefa(texto) {
    const li = document.createElement("li");
    li.textContent = texto;

    // Botão remover
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "X";

    btnRemover.addEventListener("click", () => {
        li.remove();
        removerTarefa(texto);
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);
}

// Salvar no localStorage
function salvarTarefa(texto) {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.push(texto);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Carregar tarefas
function carregarTarefas() {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.forEach(tarefa => criarTarefa(tarefa));
}

// Remover tarefa do localStorage
function removerTarefa(texto) {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas = tarefas.filter(t => t !== texto);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Alternar tema
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        botaoTema.textContent = "Escuro";
    } else {
        botaoTema.textContent = "Claro";
    }
});