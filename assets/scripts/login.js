
const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Captura os dados
    const email = document.getElementById("E-mail").value.trim();
    const senha = document.getElementById("Senha").value;
    const telefone = document.getElementById("Telefone").value.trim();

    // Verifica se os campos estão preenchidos
    if (email === "" || senha === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Verifica o e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Digite um e-mail válido!");
        return;
    }

    // Verifica a senha
    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Verifica o telefone
    const numero = telefone.replace(/\D/g, "");

    if (numero.length < 10 || numero.length > 11) {
        alert("Digite um telefone válido!");
        return;
    }

    alert("Login realizado com sucesso!");

    // Vai para a página inicial
    window.location.href = "../../index.html";

});
