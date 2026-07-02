function calcular() {

    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);

    let media = (nota1 + nota2) / 2;

    if (media >= 60) {
        document.getElementById("resultado").innerHTML =
            "Média: " + media + "<br>Aluno Aprovado!";
    } else {
        document.getElementById("resultado").innerHTML =
            "Média: " + media + "<br>Aluno Reprovado!";
    }

}
