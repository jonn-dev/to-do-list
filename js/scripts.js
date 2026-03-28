function adicionarTarefa() {
  let input = document.querySelector("input");

  if (input.value.length == 0) {
    alert("[ERROR] Campo vazio");
  } else {
    let valorTarefa = input.value;

    let li = document.createElement("li");
    li.innerHTML =
      valorTarefa + '<span onclick="deletarTarefa(this)">❌</span>';

    document.querySelector("ul").appendChild(li);

    input.value = "";
  }
}

function deletarTarefa(elemento) {
  elemento.parentElement.remove();
}
