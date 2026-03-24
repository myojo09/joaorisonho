// function calcularIMC(peso, altura) {
//     let imc = peso / altura ** 2
//     if (imc <= 18.5) {
//         console.log("Abaixo do peso");
//     } else if (imc > 18.5 && imc <= 29.9) {
//         console.log("Peso normal");
//     } else if (imc > 24.9 && imc <= 29.9) {
//         console.log("Sobrepeso");
//     } else if (imc > 29.9 && imc <= 39.9) {
//         console.log("Sobrepeso");
//     } else {
//         console.log("Obesidade grave")
//     }
// }

// calcularIMC(81, 1.70) {

// function saudacao(ola, mundo)

// let saudacao = ola, mundo
// }
// function saudacao() {
//    console.log("Ola, Mundo!") 
// }
// saudacao()
// function saudacaoPersonalizada(nome) {
//    console.log(`Ola, ${nome}`) 
// }
// saudacaoPersonalizada("Joao")

// function concatenar(texto, numero) {
//     return `${texto}${numero}`;
// }
// console.log(concatenar("jota, 20"))

// 1
const lista1 = [
  { nome: 'João', idade: 18 },
  { nome: 'Maria', idade: 15 }
];

// 2
const lista2 = [
  { nome: 'Pedro', idade: 30 },
  { nome: 'Clara', idade: 25 }
];

// 3
const lista3 = [
  { nome: 'Rafa', idade: 12 },
  { nome: 'Bia', idade: 14 }
];

// 4
const lista4 = [
  { nome: 'Lucas', idade: 19 },
  { nome: 'Fernanda', idade: 17 }
];

// 5
const lista5 = [
  { nome: 'Gustavo', idade: 40 },
  { nome: 'Aline', idade: 18 }
];

// 6
const lista6 = [
  { nome: 'Marcos', idade: 16 },
  { nome: 'Juliana', idade: 21 }
];

// 7
const lista7 = [
  { nome: 'Patrícia', idade: 28 },
  { nome: 'Renato', idade: 17 }
];

// 8
const lista8 = [
  { nome: 'Diego', idade: 22 },
  { nome: 'Larissa', idade: 13 }
];

// 9
const lista9 = [
  { nome: 'Sofia', idade: 18 },
  { nome: 'Mateus', idade: 18 }
];

// 10
// function encontrarMaisVelho(pessoas) {
//     let maisVelho = pessoas[0];

//     for (let i = 1; i < pessoas.length; i++) {
//         if (pessoas[i].idade > maisVelho.idade) {
//             maisVelho = pessoas[i];
//         }
//     }

//     return maisVelho;
// }
// const pessoas = [
//   {
//     nome: "Ana Souza",
//     idade: 28,
//     email: "ana.souza@email.com",
//     cidade: "Fortaleza",
//     profissao: "Designer"
//   },
//   {
//     nome: "Carlos Lima",
//     idade: 35,
//     email: "carlos.lima@email.com",
//     cidade: "São Paulo",
//     profissao: "Engenheiro"
//   },
//   {
//     nome: "Mariana Alves",
//     idade: 22,
//     email: "mariana.alves@email.com",
//     cidade: "Recife",
//     profissao: "Estudante"
//   },
//   {
//     nome: "João Pereira",
//     idade: 40,
//     email: "joao.pereira@email.com",
//     cidade: "Curitiba",
//     profissao: "Advogado"
//   },
//   {
//     nome: "Fernanda Rocha",
//     idade: 31,
//     email: "fernanda.rocha@email.com",
//     cidade: "Salvador",
//     profissao: "Médica"
//   },
//   {
//     nome: "Lucas Martins",
//     idade: 27,
//     email: "lucas.martins@email.com",
//     cidade: "Belo Horizonte",
//     profissao: "Programador"
//   },
//   {
//     nome: "Juliana Castro",
//     idade: 29,
//     email: "juliana.castro@email.com",
//     cidade: "Porto Alegre",
//     profissao: "Arquiteta"
//   },
//   {
//     nome: "Rafael Gomes",
//     idade: 33,
//     email: "rafael.gomes@email.com",
//     cidade: "Brasília",
//     profissao: "Analista"
//   },
//   {
//     nome: "Patrícia Nunes",
//     idade: 26,
//     email: "patricia.nunes@email.com",
//     cidade: "Natal",
//     profissao: "Enfermeira"
//   },
//   {
//     nome: "Ana Souza",
//     idade: 38,
//     email: "eduardo.teixeira@email.com",
//     cidade: "Manaus",
//     profissao: "Administrador"
//   }
// ]
// function encontrarMaisVelho(pessoas) {
//     let maisVelho = pessoas[0];

//     for (let i = 1; i < pessoas.length; i++) {
//         if (pessoas[i].idade > maisVelho.idade) {
//             maisVelho = pessoas[i];
//         }
//     }

//     return maisVelho;
// }

// const resultado = encontrarMaisVelho(pessoas);
// console.log(resultado);

// 
const pessoas = [
  {
    nome: "Ana Souza",
    idade: 28,
    email: "ana.souza@email.com",
    cidade: "Fortaleza",
    profissao: "Designer"
  },
  {
    nome: "Carlos Lima",
    idade: 35,
    email: "carlos.lima@email.com",
    cidade: "São Paulo",
    profissao: "Engenheiro"
  },
  {
    nome: "Mariana Alves",
    idade: 22,
    email: "mariana.alves@email.com",
    cidade: "Recife",
    profissao: "Estudante"
  },
  {
    nome: "João Pereira",
    idade: 40,
    email: "joao.pereira@email.com",
    cidade: "Curitiba",
    profissao: "Advogado"
  },
  {
    nome: "Fernanda Rocha",
    idade: 31,
    email: "fernanda.rocha@email.com",
    cidade: "Salvador",
    profissao: "Médica"
  },
  {
    nome: "Lucas Martins",
    idade: 27,
    email: "lucas.martins@email.com",
    cidade: "Belo Horizonte",
    profissao: "Programador"
  },
  {
    nome: "Juliana Castro",
    idade: 29,
    email: "juliana.castro@email.com",
    cidade: "Porto Alegre",
    profissao: "Arquiteta"
  },
  {
    nome: "Rafael Gomes",
    idade: 33,
    email: "rafael.gomes@email.com",
    cidade: "Brasília",
    profissao: "Analista"
  },
  {
    nome: "Patrícia Nunes",
    idade: 26,
    email: "patricia.nunes@email.com",
    cidade: "Natal",
    profissao: "Enfermeira"
  },
  {
    nome: "Ana Souza",
    idade: 38,
    email: "eduardo.teixeira@email.com",
    cidade: "Manaus",
    profissao: "Administrador"
  }
]

function encotrarUsario(pessoas,nome) {
    for (let index = 0; index < pessoas.length; index++) {
        if (pessoas[index].nome === nome) {
            console.log(pessoas[index]);
            return
        }
        
        
        
    }
    console.log("Usuários não encontrado");
    
}

function encontrarUsuarioPorEmail(pessoas, email) {
    const usuario = pessoas.find(p => p.email === email);

    if (!usuario) {
        console.log("Usuário não encontrado");
        return;
    }

    console.log(usuario);
}