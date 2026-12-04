document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    const campos = this.querySelectorAll("input");

    for (let campo of campos) {
        if (campo.value.trim() === "") {
            alert("Preencha todos os campos!");
            campo.focus();
            return;
        }
    }

    alert("Dados preenchidos com sucesso!");

    window.location.href = "../../index.html";
});