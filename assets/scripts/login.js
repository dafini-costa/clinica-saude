const formulario = document.getElementById("cadastroForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("Nome").value;
    const senha = document.getElementById("Senha").value;
    const confirmar = document.getElementById("Confirme-senha").value;

    if (nome === "" || senha === "" || confirmar === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha !== confirmar) {
        alert("As senhas não coincidem!");
        return;
    }

    alert("Cadastro realizado com sucesso!");
    window.location.href = "../../index.html";
});