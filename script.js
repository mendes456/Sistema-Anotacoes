// --------------------------------------------------------



let anotacoes =
    JSON.parse(localStorage.getItem("anotacoes")) || [];

let indiceEditando = -1;


// --------------------------------------------------------
// adicionar anotacao


function adicionarAnotacao() {

    let input =
        document.getElementById("inputAnotacao");

    let texto = input.value;

    if (texto.trim() === "") {
        alert("Digite uma anotação válida!");
        return;
    }

    const agora = new Date();

    const dataFormatada =
        agora.toLocaleDateString("pt-BR") + " " +
        agora.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit"
        });

    anotacoes.push({
        texto: texto,
        data: dataFormatada
    });

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    input.value = "";

    mostrarAnotacoes();
}


// --------------------------------------------------------
// MOSTRAR ANOTAÇÕES

function mostrarAnotacoes() {

    let lista =
        document.getElementById("listaAnotacoes");

    lista.innerHTML = "";

    if (anotacoes.length === 0) {

        lista.innerHTML = `
            <p class="sem-anotacoes">
                Nenhuma anotação encontrada 📭
            </p>
        `;
        return;
    }

    for (let i = 0; i < anotacoes.length; i++) {

        
        // MODO EDIÇÃO (TEXTAREA)
        

        if (indiceEditando === i) {

            lista.innerHTML += `
                <div class="anotacao">

                    <small class="data-anotacao">
                        📅 ${anotacoes[i].data}
                    </small>

                    <textarea id="editInput${i}">
${anotacoes[i].texto}</textarea>

                    <div class="acoes">

                        <button onclick="salvarEdicao(${i})">
                            Salvar
                        </button>

                        <button onclick="cancelarEdicao()">
                            Cancelar
                        </button>

                    </div>

                </div>
            `;
        }

        // MODO NORMAL
       

        else {

            lista.innerHTML += `
                <div class="anotacao">

                    <small class="data-anotacao">
                        📅 ${anotacoes[i].data}
                    </small>

                    <div class="texto-anotacao">
                        ${anotacoes[i].texto}
                    </div>

                    <div class="acoes">

                        <button onclick="editarAnotacao(${i})">
                            Editar
                        </button>

                        <button onclick="removerAnotacao(${i})">
                            Remover
                        </button>

                    </div>

                </div>
            `;
        }
    }
}


// EDITAR

function editarAnotacao(indice) {

    indiceEditando = indice;

    mostrarAnotacoes();
}



// --------------------------------------------------------
// SALVAR EDIÇÃO


function salvarEdicao(indice) {

    let textarea =
        document.getElementById(`editInput${indice}`);

    let novoTexto = textarea.value;

    if (novoTexto.trim() === "") {
        alert("Digite uma anotação válida!");
        return;
    }

    anotacoes[indice].texto = novoTexto;

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    indiceEditando = -1;

    mostrarAnotacoes();
}



// --------------------------------------------------------
// CANCELAR

function cancelarEdicao() {

    indiceEditando = -1;

    mostrarAnotacoes();
}



// --------------------------------------------------------
// REMOVER

function removerAnotacao(indice) {

    anotacoes.splice(indice, 1);

    localStorage.setItem(
        "anotacoes",
        JSON.stringify(anotacoes)
    );

    mostrarAnotacoes();
}



// --------------------------------------------------------
// INICIAR

mostrarAnotacoes();