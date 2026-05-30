
const alunos = [
    { nome: "Eduardo", nota: 9.5 },
    { nome: "Sarah", nota: 5.0 },
    { nome: "Lucas", nota: 7.0 },
    { nome: "Amanda", nota: 4.5 },
    { nome: "Roberto", nota: 8.0 }
];

const filtrarAprovados = (listaDeAlunos) => {
    return listaDeAlunos.filter(aluno => aluno.nota >= 6);
};

const alunosAprovados = filtrarAprovados(alunos);

console.log("--- Lista de Alunos Aprovados ---");
console.log(alunosAprovados);