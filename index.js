/**** Escreva o código abaixo 👇******/
function somar(a, b) {
  const soma = a + b;
  return soma;
}

function multiplicar(a, b) {
  const prod = a * b;
  return prod;
}

function subtrair(a, b) {
  const dif = a - b;
  return dif;
}

function dividir(a, b) {
  if(b === 0) {
    throw new Error("Erro: divisão por zero");
  } else {
    const div = a / b;
    return div;
  }
}

function calcularMedia(a, b, c, d) {
  const soma = a + b + c + d;
  const media = dividir(soma, 4);
  return media;
}

function elevarPotencia(a, b) {
  const pot = Math.pow(a, b);
  return pot;
}

function calcularAreaRetangulo(a, b) {
  const area = multiplicar(a, b)
  return area;
}

function verificarParOuImpar(a) {
  const verify = a % 2;
  if (verify === 0) {
    return "par"
  } else {
    return "ímpar"
  }
}

function calcularRaizQuadrada(a) {
  const raiz = Math.sqrt(a);
  return raiz;
}

function calcularHipotenusa(a, b) {
  const a1 = elevarPotencia(a, 2);
  const b1 = elevarPotencia(b, 2);
  const soma = somar(a1, b1);
  const hip = calcularRaizQuadrada(soma);
  return hip;
}

/**** Escreva o código acima ☝️******/

//Não altere as linhas abaixo
module.exports = {
  somar,
  multiplicar,
  subtrair,
  dividir,
  calcularMedia,
  elevarPotencia,
  calcularAreaRetangulo,
  verificarParOuImpar,
  calcularRaizQuadrada,
  calcularHipotenusa,
};
