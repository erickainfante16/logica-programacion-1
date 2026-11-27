// Se solicita al usuario que ingrese tres números
let num1 = Number(prompt("Escribe el primer número:"));
let num2 = Number(prompt("Escribe el segundo número:"));
let num3 = Number(prompt("Escribe el tercer número:"));

// Se valida si los números son iguales
if (num1 === num2 && num2 === num3) {
  console.log("Los números son iguales");
  document.body.innerHTML += "<p>Los números son iguales</p>";
} else {
  let mayor;
  let centro;
  let menor;

  // Se valida cuál es el número mayor, el del medio y el menor
  if (num1 >= num2 && num1 >= num3) {
    mayor = num1;
    if (num2 >= num3) {
      centro = num2;
      menor = num3;
    } else {
      centro = num3;
      menor = num2;
    }
  } else if (num2 >= num1 && num2 >= num3) {
    mayor = num2;
    if (num1 >= num3) {
      centro = num1;
      menor = num3;
    } else {
      centro = num3;
      menor = num1;
    }
  } else {
    mayor = num3;
    if (num1 >= num2) {
      centro = num1;
      menor = num2;
    } else {
      centro = num2;
      menor = num1;
    }
  }

  // Se imprimen los números en orden de mayor a menor
  console.log("De mayor a menor:", mayor + ", " + centro + ", " + menor);
  
  // Se imprimen los números en orden de menor a mayor
  console.log("De menor a mayor:", menor + ", " + centro + ", " + mayor);

  document.body.innerHTML += "<p>Mayor: " + mayor + ", Centro: " + centro + ", Menor: " + menor + "</p>";
  document.body.innerHTML += "<p>De mayor a menor: " + mayor + ", " + centro + ", " + menor + "</p>";
  document.body.innerHTML += "<p>De menor a mayor: " + menor + ", " + centro + ", " + mayor + "</p>";
}