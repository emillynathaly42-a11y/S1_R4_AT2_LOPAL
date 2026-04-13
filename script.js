let valor = Number(prompt("Digite o valor da compra:"));

if (valor >= 150) {
    let desconto = valor * 0.02;
    let total = valor - desconto;

    alert("Desconto: " + desconto);
    alert("Total: " + total);
} else {
    let cashback = valor * 0.02;

    alert("Total: " + valor);
    alert("Cashback: " + cashback);
}

