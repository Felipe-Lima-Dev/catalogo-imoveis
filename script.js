// array com os imoveis iniciais - fixos
const imoveisIniciais = [
    {
        id: 1,
        titulo: "Apartamento Luxo",
        bairro: "Centro",
        preco: 500000,
        quarto: 3,
        imagem: "apartamento_luxo.jpg"
    },
    {
        id: 2,
        titulo: "Casa de Campo",
        bairro: "São José",
        preco: 350000,
        quarto: 4,
        imagem: "casa_campo.jpg"
    },
    {
        id: 3,
        titulo: "Cobertura Moderna",
        bairro: "Boa Vista",
        preco: 750000,
        quarto: 5,
        imagem: "cobertura_moderna.jpg"
    }
];

// carrega array de imoveis do localStorage ou o imoveisIniciais
let imoveis = JSON.parse(localStorage.getItem("catalogoImoveis")) || imoveisIniciais

// salva imoveis no localstorage
function salvarImoveis(){
    localStorage.setItem("catalogoImoveis", JSON.stringify(imoveis))
}





const form = document.querySelector("#formulario");

 form.addEventListener("submit", function(event) {
    event.preventDefault();
 });


function exibirImoveis() {
    const container = document.querySelector(".imoveis-container");
    container.innerHTML = "";

    imoveis.forEach(imovel => {
        const imovelDiv = document.createElement("div");
        imovelDiv.classList.add("imovel");

        const imagem = document.createElement("img");
        imagem.src = imovel.imagem;
        imagem.alt = imovel.titulo;

        const titulo = document.createElement("h2");
        titulo.textContent = imovel.titulo;

        const bairro = document.createElement("p");
        bairro.textContent = imovel.bairro;

        const preco = document.createElement("p");
        preco.textContent = `Preço: R$ ${imovel.preco.toLocaleString('pt-BR')}`;

        const quarto = document.createElement("p");
        quarto.textContent = `Quartos: ${imovel.quarto}`;

        imovelDiv.appendChild(imagem);
        imovelDiv.appendChild(titulo);
        imovelDiv.appendChild(bairro);
        imovelDiv.appendChild(preco);
        imovelDiv.appendChild(quarto);

        container.appendChild(imovelDiv);
    });
}

document.addEventListener("DOMContentLoaded", exibirImoveis);


console.log(imoveis[0].titulo);

