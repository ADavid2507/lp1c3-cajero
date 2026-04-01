let saldo = 1000;

function retirar() {
    let valor = document.getElementById("Retiro").value;
    restar(parseInt(valor));
    saldoDisponible();
}

function restar(valor) {
    if (valor <= saldo) {
        saldo -= valor;
        console.log("saldo: " + saldo);
        
        alert("El valor a retirar es: " + valor);
    } else {
        alert("Saldo insuficiente");
    }
    agregarHistorial("Retiro", valor);
    document.getElementById("Retiro").value = "";
}

function sumar(valor) {
    console.log("Saldo: " + saldo);
    
    if (valor <= 0) {
        alert("El valor a depositar debe ser mayor a 0");
        return;
    }
    saldo += parseInt(valor);
    alert("El valor a depositar es: " + valor);
}

function depositar() {
    let valor = document.getElementById("Deposito").value;
    sumar(parseInt(valor));
    saldoDisponible();
    agregarHistorial("Deposito", valor);
    document.getElementById("Deposito").value = "";
}

function saldoDisponible() {
    document.getElementById("visor").textContent = saldo;
}

function ocultar() {
    let visor = document.getElementById("visor");
    let btn = document.querySelector(".ocultar");
    if (visor.style.display === "none") {
        visor.style.display = "inline";
        btn.textContent = "Ocultar Saldo";
    } else {
        visor.style.display = "none";
        btn.textContent = "Mostrar Saldo";
    }
}

function agregarHistorial(tipo, valor){
    let lista = document.getElementById("historial");
    let item =  document.createElement("li");
    item.textContent = tipo + ": S/ " + valor + " | saldo: S/ " + saldo;
    lista.prepend(item);
}