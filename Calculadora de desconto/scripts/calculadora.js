function calculaDesconto() {
	//Entrada de dados
	let valorOriginal = document.getElementById("valor").value;
	let valorDesconto = document.getElementById("desconto").value;

	//Processamento
	let valorFinal = valorOriginal - valorOriginal * (valorDesconto / 100);

	//Saída
	document.getElementById("resultado").innerText =
		"O valor final é: " + valorFinal;
}
