//Entrada
const valorJantar= prompt("Por favor, insira um valor:");

//Processamento

const valorGorjeta = valorJantar * 0.10;
const valorTotal = Number(valorJantar) + valorGorjeta;

//Saída
alert("O valor total da conta é: " + valorTotal);