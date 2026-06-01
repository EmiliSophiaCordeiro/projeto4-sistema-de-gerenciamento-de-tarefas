function adicionarTarefa(lista,tarefa){

if(!tarefa || tarefa.trim()===""){
return lista;
}

lista.push({
descricao:tarefa,
concluida:false
});

return lista;
}

function concluirTarefa(lista,index){

lista[index].concluida=true;

return lista;
}

module.exports={
adicionarTarefa,
concluirTarefa
};