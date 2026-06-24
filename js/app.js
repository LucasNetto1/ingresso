document.getElementById('qtd-pista').value = 100;
document.getElementById('qtd-superior').value = 200;
document.getElementById('qtd-inferior').value = 400;


function comprar(){
    let ingresso = document.getElementById('tipo-ingresso').value;
    let quantidade = document.getElementById('qtd').value;
    let quantidadeUnidade = document.getElementById(`qtd-${ingresso}`).innerHTML;
    if(quantidadeUnidade >= quantidade){
    let calculo = quantidadeUnidade - quantidade;
    document.getElementById(`qtd-${ingresso}`).innerHTML = calculo;
    alert("Compra bem sucedida!")
    }else{
        alert("Não há ingressos suficiente");
    }
}