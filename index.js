const alunos = [
  { nome: "Arrascaeta", nota1: 9.0, nota2: 8.5 },
  { nome: "Gerson", nota1: 7.0, nota2: 6.0 },
  { nome: "Pedro", nota1: 8.0, nota2: 9.0 },
  { nome: "Bruno Henrique", nota1: 5.0, nota2: 6.0 },
  { nome: "De La Cruz", nota1: 11, nota2: 7.5 },
  { nome: "Léo Pereira", nota1: "abc", nota2: 8 },
];

function calcularMedia(nota1, nota2) {
  return (nota1 + nota2) / 2;
}

function notaValida(nota) {
  return (
    typeof nota === "number" &&
    Number.isFinite(nota) &&
    nota >= 0 &&
    nota <= 10
  );
}

alunos.forEach((aluno) => {
  if (!notaValida(aluno.nota1) || !notaValida(aluno.nota2)) {
    console.log(aluno.nome, "- notas inválidas (use números entre 0 e 10)");
    return;
  }

  const media = calcularMedia(aluno.nota1, aluno.nota2);

  let situacao;

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  console.log(aluno.nome, media.toFixed(2), situacao);
});