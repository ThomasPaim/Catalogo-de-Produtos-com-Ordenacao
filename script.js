const inputProduto = document.querySelector("#input-produto");
const inputPreco = document.querySelector("#input-preco");
const divProduto = document.querySelector("#div-display-produtos");
const btnProduto = document.querySelector("#btnProduto");

// Botões
const crescBubble = document.querySelector("#crescBubble");
const descBubble = document.querySelector("#descBubble");

const crescQuick = document.querySelector("#crescQuick");
const descQuick = document.querySelector("#descQuick");

const ordenarNome = document.querySelector("#ordenarNome");

const cresMerge = document.querySelector("#cresMerge");
const descMerge = document.querySelector("#descMerge");
const nomeMerge = document.querySelector("#nomeMerge");

const listaProduto = [];

// ====================================================================
// Adicionar Produto
// ====================================================================

function receberValoresInsercaoLista() {
  if (!inputProduto.value || !inputPreco.value) {
    alert("Preencha todos os campos!");
    return;
  }

  const produto = {
    nome: inputProduto.value,
    preco: Number(inputPreco.value),
  };

  listaProduto.push(produto);

  inputProduto.value = "";
  inputPreco.value = "";

  mostrarListaProdutosOrdenada();
}

btnProduto.addEventListener("click", (event) => {
  event.preventDefault();
  receberValoresInsercaoLista();
});

// ====================================================================
// Bubble Sort Crescente
// ====================================================================

function bubbleSort() {
  let temp;

  for (let i = 0; i < listaProduto.length - 1; i++) {
    for (let j = 0; j < listaProduto.length - i - 1; j++) {
      if (listaProduto[j].preco > listaProduto[j + 1].preco) {
        temp = listaProduto[j];
        listaProduto[j] = listaProduto[j + 1];
        listaProduto[j + 1] = temp;
      }
    }
  }

  console.log("Bubble Crescente:", listaProduto);
  mostrarListaProdutosOrdenada();
}

// ====================================================================
// Bubble Sort Decrescente
// ====================================================================

function descBubbleSort() {
  let temp;

  for (let i = 0; i < listaProduto.length - 1; i++) {
    for (let j = 0; j < listaProduto.length - i - 1; j++) {
      if (listaProduto[j].preco < listaProduto[j + 1].preco) {
        temp = listaProduto[j];
        listaProduto[j] = listaProduto[j + 1];
        listaProduto[j + 1] = temp;
      }
    }
  }

  console.log("Bubble Decrescente:", listaProduto);
  mostrarListaProdutosOrdenada();
}

// ====================================================================
// Bubble Sort Nome
// ====================================================================

function ordernarPorNomeBubleSort() {
  let temp;
  let n = listaProduto.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (
        listaProduto[j].nome.toLowerCase() >
        listaProduto[j + 1].nome.toLowerCase()
      ) {
        temp = listaProduto[j];
        listaProduto[j] = listaProduto[j + 1];
        listaProduto[j + 1] = temp;
      }
    }
  }
  console.log("Produtos nomes :", listaProduto);
  mostrarListaProdutosOrdenada();
}

// ====================================================================
// Quick Sort Crescente
// ====================================================================

function quickSort(array, inicio, fim) {
  if (inicio < fim) {
    let pivo = particionar(array, inicio, fim);

    quickSort(array, inicio, pivo - 1);
    quickSort(array, pivo + 1, fim);
  }
}

function particionar(array, inicio, fim) {
  let pivo = array[fim].preco;
  let i = inicio - 1;

  for (let j = inicio; j < fim; j++) {
    if (array[j].preco < pivo) {
      i++;

      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  [array[i + 1], array[fim]] = [array[fim], array[i + 1]];

  return i + 1;
}

// ====================================================================
// Quick Sort Decrescente
// ====================================================================

function quickSortDesc(array, inicio, fim) {
  if (inicio < fim) {
    let pivo = particionarDesc(array, inicio, fim);

    quickSortDesc(array, inicio, pivo - 1);
    quickSortDesc(array, pivo + 1, fim);
  }
}

function particionarDesc(array, inicio, fim) {
  let pivo = array[fim].preco;
  let i = inicio - 1;

  for (let j = inicio; j < fim; j++) {
    if (array[j].preco > pivo) {
      i++;

      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  [array[i + 1], array[fim]] = [array[fim], array[i + 1]];

  return i + 1;
}

//====================================================================
//  Função de Comparação (usada só pelo Merge Sort, decide preco ou nome)
//====================================================================
// Retorna negativo -> produtoA vem ANTES de produtoB
// Retorna positivo -> produtoA vem DEPOIS de produtoB
// Retorna zero     -> estão empatados

function comparar(produtoA, produtoB, criterio) {
  if (criterio === "nome") {
    return produtoA.nome.localeCompare(produtoB.nome);
  }
  return produtoA.preco - produtoB.preco;
}

//====================================================================
//  Merge Sort Crescente
//====================================================================

function mergeSort(array, criterio = "preco") {
  if (array.length <= 1) {
    return array;
  }

  const meio = Math.floor(array.length / 2);

  const esquerda = mergeSort(array.slice(0, meio), criterio);
  const direita = mergeSort(array.slice(meio), criterio);

  return merge(esquerda, direita, criterio);
}

function merge(esquerda, direita, criterio) {
  let resultado = [];
  let i = 0;
  let j = 0;

  while (i < esquerda.length && j < direita.length) {
    if (comparar(esquerda[i], direita[j], criterio) <= 0) {
      resultado.push(esquerda[i]);
      i++;
    } else {
      resultado.push(direita[j]);
      j++;
    }
  }

  while (i < esquerda.length) {
    resultado.push(esquerda[i]);
    i++;
  }

  while (j < direita.length) {
    resultado.push(direita[j]);
    j++;
  }

  return resultado;
}

// ====================================================================
// Decrescrente Merge
// ====================================================================

function mergeSortDesc(array, criterio = "preco") {
  if (array.length <= 1) {
    return array;
  }

  const meio = Math.floor(array.length / 2);

  const esquerda = mergeSortDesc(array.slice(0, meio), criterio);
  const direita = mergeSortDesc(array.slice(meio), criterio);

  return mergeDesc(esquerda, direita, criterio);
}

function mergeDesc(esquerda, direita, criterio) {
  let resultado = [];
  let i = 0;
  let j = 0;

  while (i < esquerda.length && j < direita.length) {
    if (comparar(esquerda[i], direita[j], criterio) >= 0) {
      resultado.push(esquerda[i]);
      i++;
    } else {
      resultado.push(direita[j]);
      j++;
    }
  }

  while (i < esquerda.length) {
    resultado.push(esquerda[i]);
    i++;
  }

  while (j < direita.length) {
    resultado.push(direita[j]);
    j++;
  }

  return resultado;
}

// ====================================================================
// Eventos dos Botões
// ====================================================================

crescBubble.addEventListener("click", () => {
  bubbleSort();
});

descBubble.addEventListener("click", () => {
  descBubbleSort();
});

crescQuick.addEventListener("click", () => {
  quickSort(listaProduto, 0, listaProduto.length - 1);
  mostrarListaProdutosOrdenada();
});

descQuick.addEventListener("click", () => {
  quickSortDesc(listaProduto, 0, listaProduto.length - 1);
  mostrarListaProdutosOrdenada();
});

ordenarNome.addEventListener("click", () => {
  ordernarPorNomeBubleSort();
});

cresMerge.addEventListener("click", () => {
  const ordenado = mergeSort([...listaProduto]);

  listaProduto.length = 0;
  listaProduto.push(...ordenado);

  mostrarListaProdutosOrdenada();
});

descMerge.addEventListener("click", () => {
  const ordenado = mergeSortDesc([...listaProduto]);

  listaProduto.length = 0;
  listaProduto.push(...ordenado);

  mostrarListaProdutosOrdenada();
});

nomeMerge.addEventListener("click", () => {
  const ordenado = mergeSort([...listaProduto], "nome");

  listaProduto.length = 0;
  listaProduto.push(...ordenado);

  mostrarListaProdutosOrdenada();
});

// ====================================================================
// Exibir Produtos
// ====================================================================

function mostrarListaProdutosOrdenada() {
  divProduto.innerHTML = "";

  listaProduto.forEach((produto) => {
    const div = document.createElement("div");
    div.classList.add("produto");

    const nomeProduto = document.createElement("h2");
    const precoProduto = document.createElement("p");

    nomeProduto.textContent = produto.nome;
    precoProduto.textContent = `R$ ${produto.preco}`;

    div.appendChild(nomeProduto);
    div.appendChild(precoProduto);

    divProduto.appendChild(div);
  });
}
