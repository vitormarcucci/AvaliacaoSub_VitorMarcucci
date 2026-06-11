function exibirDados() {
    const formulario = document.getElementById("meuFormulario");

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    document.getElementById("outNome").textContent =
        document.getElementById("nome").value;

    document.getElementById("outEmail").textContent =
        document.getElementById("email").value;

    document.getElementById("outTelefone").textContent =
        document.getElementById("telefone").value;

    let data = document.getElementById("dataNascimento").value;

    if (data) {
        let partes = data.split("-");
        data = partes[2] + "/" + partes[1] + "/" + partes[0];
    }

    document.getElementById("outData").textContent = data;

    document.getElementById("outConheceu").textContent =
        document.getElementById("conheceu").value;

    document.getElementById("outMensagem").textContent =
        document.getElementById("mensagem").value;

    document.getElementById("confirmacao")
        .classList.remove("escondido");

    document.getElementById("confirmacao")
        .scrollIntoView({ behavior: "smooth" });
}

function confirmarEnvio() {
    alert("Proposta enviada com sucesso para a Volkswagen!");

    document.getElementById("meuFormulario").reset();

    document.getElementById("confirmacao")
        .classList.add("escondido");
}