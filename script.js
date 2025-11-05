let pantalla = document.getElementById("pantalla");

function agregar(valor) {
  pantalla.value += valor;
}

function borrar() {
  pantalla.value = "";
}

function calcular() {
  try {
    pantalla.value = eval(pantalla.value);
  } catch {
    pantalla.value = "Error";
  }
}

function aplicarIGV(operacion) {
  let igv = parseFloat(document.getElementById("igv").value);
  let valor = parseFloat(pantalla.value);

  if (isNaN(valor) || isNaN(igv)) {
    pantalla.value = "Error";
    return;
  }

  let igvCalculado = valor * (igv / 100);
  if (operacion === "+") {
    pantalla.value = (valor + igvCalculado).toFixed(2);
  } else if (operacion === "-") {
    pantalla.value = (valor - igvCalculado).toFixed(2);
  }
}
