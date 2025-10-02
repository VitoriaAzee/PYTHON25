javascript
function verificarCapacidade() {
  const capacidadeMaxima = 100;
  const input = document.getElementById("inputPessoas");
  const resultado = document.getElementById("resultado");

  const totalPessoas = parseInt(input.value);

  if (isNaN(totalPessoas) || totalPessoas < 0) {
    resultado.textContent = "Por favor, insira um número válido.";
    resultado.style.color = "red";
    return;
  }

  if (totalPessoas <= capacidadeMaxima) {
    resultado.textContent = "Todos podem entrar.";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "O grupo excede a capacidade.";
    resultado.style.color = "red";
  }
}
