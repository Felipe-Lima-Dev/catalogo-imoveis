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

let imoveis = JSON.parse(localStorage.getItem("imoveis")) || imoveisIniciais;

function salvarImoveis(){
    localStorage.setItem("catalogoImoveis", JSON.stringify(imoveis));
}

function exibirImoveis() {
    const container = document.querySelector(".imoveis-container")
    container.innerHTML = "";

    if (imoveis.length === 0) {
        container.innerHTML = "<p>Nenhum imóvel cadastrado ainda</p>";
        return;
    }

    imoveis.forEach((imovel, index) => {
        const precoFormatado = Number(imovel.preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        container.innerHTML += `
            <article class="card card-imovel${index + 1}">
                <div>
                    <h2>Imóvel ${index + 1}</h2>
                    <img class="img" src="${imovel.imagem}" alt="Imagem do ${imovel.titulo}">
                    <p>${imovel.titulo}</p>
                    <p>Bairro: ${imovel.bairro}</p>
                    <p>${precoFormatado}</p>
                    <p>${imovel.quarto} quartos</p>
                    <button class="button button${index + 1}" type="button" onclick="excluirImovel(${imovel.id})">Excluir</button>
                </div>
            </article>
        `;
    });
}