let tarefas = [];

function adicionar() {

const input =
document.getElementById("tarefaInput");

const texto =
input.value.trim();

if(texto === ""){
return;
}

tarefas.push({
descricao:texto,
concluida:false
});

input.value="";

renderizar();
}

function concluir(index){

tarefas[index].concluida =
!tarefas[index].concluida;

renderizar();
}

function excluirTarefa(index){

tarefas.splice(index,1);

renderizar();
}

function atualizarContadores(){

const total =
tarefas.length;

const concluidas =
tarefas.filter(t=>t.concluida).length;

const pendentes =
total - concluidas;

document.getElementById("total")
.textContent=total;

document.getElementById("pendentes")
.textContent=pendentes;

document.getElementById("concluidas")
.textContent=concluidas;
}

function renderizar(){

const lista =
document.getElementById("listaTarefas");

lista.innerHTML="";

tarefas.forEach((tarefa,index)=>{

const li =
document.createElement("li");

li.className="item";

li.innerHTML=`

<div class="info">

<input
type="checkbox"
${tarefa.concluida ? "checked" : ""}
onclick="concluir(${index})">

<span class="${tarefa.concluida ? "concluida" : ""}">
${tarefa.descricao}
</span>

</div>

<div class="acoes">

<span class="status ${tarefa.concluida ? "finalizada":"pendente"}">

${tarefa.concluida ? "Concluída":"Pendente"}

</span>

<button
class="excluir"
onclick="excluirTarefa(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>
`;

lista.appendChild(li);

});

atualizarContadores();
}