// BLOCO 1: ABRIR A GAVETA
let textoSalvo = localStorage.getItem("clinica-animais");
let animais = [];

if (textoSalvo !== null) {
  animais = JSON.parse(textoSalvo);
}

let escolhido = -1;

// BLOCO 2: GUARDAR NA GAVETA
function salvar() {
  let texto = JSON.stringify(animais);
  localStorage.setItem("clinica-animais", texto);
}

// BLOCO 3: PEGAR OS ELEMENTOS DA PÁGINA
let formCadastro = document.querySelector("#form-cadastro");
let campoNomeAnimal = document.querySelector("#nome-animal");
let campoIdadeAnimal = document.querySelector("#idade-do-animal");
let campoEspecie = document.querySelector("#especie");
let campoNomeDono = document.querySelector("#nome-dono");
let campoTelefone = document.querySelector("#telefone");
let aviso = document.querySelector("#aviso");

let campoBusca = document.querySelector("#busca");
let lista = document.querySelector("#lista");
let botaoApagar = document.querySelector("#apagar-tudo");

let ficha = document.querySelector("#ficha");
let formConsulta = document.querySelector("#form-consulta");
let campoData = document.querySelector("#data");
let campoMotivo = document.querySelector("#motivo");
let listaConsultas = document.querySelector("#consultas");

// BLOCO 4: CADASTRAR UM ANIMAL
formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (campoNomeAnimal.value === "" || campoNomeDono.value === "") {
    aviso.textContent = "Faltou preencher o nome do animal ou do dono.";
    aviso.style.color = "#B42318";
    return;
  }

  let animal = {
    nome: campoNomeAnimal.value,
    idade: campoIdadeAnimal.value,
    especie: campoEspecie.value,
    dono: campoNomeDono.value,
    telefone: campoTelefone.value,
    consultas: []
  };

  animais.push(animal);
  salvar();
  mostrarLista();

  aviso.textContent = animal.nome + " foi cadastrado!";
  aviso.style.color = "#0F7C73";
  formCadastro.reset();
});

// BLOCO 5: MOSTRAR A LISTA DE ANIMAIS
function mostrarLista() {
  lista.innerHTML = "";
  let busca = campoBusca.value.toLowerCase();

  for (let i = 0; i < animais.length; i = i + 1) {
    let animal = animais[i];
    let texto = animal.nome + " (" + animal.especie + ") — dono: " + animal.dono;

    if (texto.toLowerCase().includes(busca)) {
      let item = document.createElement("li");
      item.textContent = texto;
      item.className = "animal";

      item.addEventListener("click", function () {
        abrirFicha(i);
      });

      lista.appendChild(item);
    }
  }

  if (animais.length === 0) {
    lista.innerHTML = "<li>Nenhum animal cadastrado ainda.</li>";
  }
}

campoBusca.addEventListener("input", mostrarLista);

// BLOCO 6: ABRIR A FICHA DE UM ANIMAL
function abrirFicha(posicao) {
  escolhido = posicao;
  let animal = animais[posicao];

  document.querySelector("#ficha-nome").textContent = animal.nome;
  document.querySelector("#ficha-idade").textContent = animal.idade || "Não informada";
  document.querySelector("#ficha-especie").textContent = animal.especie;
  document.querySelector("#ficha-dono").textContent = animal.dono;
  document.querySelector("#ficha-telefone").textContent = animal.telefone;

  listaConsultas.innerHTML = "";

  for (let i = animal.consultas.length - 1; i >= 0; i = i - 1) {
    let consulta = animal.consultas[i];
    let item = document.createElement("li");
    item.textContent = consulta.data + " — " + consulta.motivo;
    listaConsultas.appendChild(item);
  }

  if (animal.consultas.length === 0) {
    listaConsultas.innerHTML = "<li>Nenhuma consulta registrada.</li>";
  }

  ficha.hidden = false;
}

// BLOCO 7: REGISTRAR UMA CONSULTA
formConsulta.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (campoData.value === "" || campoMotivo.value === "") {
    alert("Preencha a data e o motivo da consulta.");
    return;
  }

  let partes = campoData.value.split("-");
  let dataBonita = partes[2] + "/" + partes[1] + "/" + partes[0];

  let consulta = {
    data: dataBonita,
    motivo: campoMotivo.value
  };

  animais[escolhido].consultas.push(consulta);
  salvar();
  abrirFicha(escolhido);
  formConsulta.reset();
});

// BLOCO 8: APAGAR TUDO
botaoApagar.addEventListener("click", function () {
  let certeza = confirm("Apagar todos os cadastros?");

  if (certeza) {
    animais = [];
    salvar();
    ficha.hidden = true;
    mostrarLista();
    aviso.textContent = "";
  }
});

// BLOCO 9: AO ABRIR A PÁGINA
mostrarLista();