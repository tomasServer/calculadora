function sumar() {
    /*value solo el numero*/
    /*num1 vienete tipo cadena, por eso se debe convertir a numero*/
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let resultado = document.getElementById("result");
    let r;

    //proceso y 
    /*parseFloat convierte el valor a numero flotante*/
    r = parseFloat(num1) + parseFloat(num2);

    //resultado
    //conjunto de dispositivos capas de recibir procesar almacenar y devolver datos
    // concepto de sistemas y que es un sistema, conjuntos de elementos componentes que estan realcionados entre si para logar un objetivo comun. piesas de software unir, para gestionar procesos, agilizar procesos
    resultado.value = r;

}

function restar() {
    /*value solo el numero*/
    /*num1 vienete tipo cadena, por eso se debe convertir a numero*/
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let resultado = document.getElementById("result");
    let r;

    //proceso y 
    /*parseFloat convierte el valor a numero flotante*/
    r = parseFloat(num1) - parseFloat(num2);

    //resultado
    //conjunto de dispositivos capas de recibir procesar almacenar y devolver datos
    // concepto de sistemas y que es un sistema, conjuntos de elementos componentes que estan realcionados entre si para logar un objetivo comun. piesas de software unir, para gestionar procesos, agilizar procesos
    resultado.value = r;
}

function multiplicar() {
    /*value solo el numero*/
    /*num1 vienete tipo cadena, por eso se debe convertir a numero*/
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let resultado = document.getElementById("result");
    let r;

    //proceso y 
    /*parseFloat convierte el valor a numero flotante*/
    r = parseFloat(num1) * parseFloat(num2);
    resultado.value = r;
}

function dividir() {
    /*value solo el numero*/
    /*num1 vienete tipo cadena, por eso se debe convertir a numero*/
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let resultado = document.getElementById("result");
    let r;
    //proceso y 
    /*parseFloat convierte el valor a numero flotante*/
    r = parseFloat(num1) / parseFloat(num2);
    resultado.value = r;
}   