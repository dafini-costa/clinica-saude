
const botaoCancelar = document.querySelector(".btn--cancel");
const statusConsulta = document.querySelector(".appointment__status");

botaoCancelar.addEventListener("click", function() {

    const confirmar = confirm("Deseja cancelar esta consulta?");

    if (confirmar) {
        statusConsulta.textContent = "Cancelada";
        botaoCancelar.textContent = "Consulta cancelada";
        botaoCancelar.disabled = true;
    }

});
