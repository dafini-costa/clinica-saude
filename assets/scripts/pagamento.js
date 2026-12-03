
document.addEventListener("DOMContentLoaded", function () {

    const agendamento = JSON.parse(localStorage.getItem("agendamento")) || {};

    const especialidade = document.getElementById("especialidade-pay");
    const profissional = document.getElementById("profissional-pay");
    const dataConsulta = document.getElementById("data-consulta-pay");
    const horario = document.getElementById("horario-pay");
    const valorTotal = document.getElementById("valor-total");
    const detalhes = document.getElementById("detalhes-pagamento");
    const btnConfirmar = document.getElementById("btn-confirmar");

    const chavePix = "82de5a4d-95f4-45af-9ef6-59803bb7d1c5";
    const imagemQrCode = "../images/qrcode-pix.jpeg";

    // Dados da consulta
    especialidade.textContent = agendamento.especialidade || "";
    profissional.textContent = agendamento.profissional || "";
    dataConsulta.textContent = agendamento.data || "";
    horario.textContent = agendamento.horario || "";

    const valor = Number(agendamento.valor);
    valorTotal.textContent = Number.isFinite(valor) && agendamento.valor !== ""
        ? valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        : "Valor não informado";

    // Formas de pagamento
    document.querySelectorAll('input[name="pagamento"]').forEach(opcao => {

        opcao.addEventListener("change", function () {

            if (this.value === "pix") {

                detalhes.innerHTML = `
                    <div class="pagamento-pix">
                        <h3>Pagamento via Pix</h3>
                        <p>Escaneie o QR Code ou copie a chave Pix.</p>
                        <img src="${imagemQrCode}" alt="QR Code Pix" class="imagem-qrcode">
                        <p><strong>Chave Pix:</strong></p>
                        <div class="chave-pix">
                            <span>${chavePix}</span>
                            <button type="button" id="copiar-pix">Copiar chave</button>
                        </div>
                    </div>
                `;

                document.getElementById("copiar-pix").onclick = () => {
                    navigator.clipboard.writeText(chavePix);
                    alert("Chave Pix copiada!");
                };

            } else if (this.value === "credito") {

                detalhes.innerHTML = `
                    <div class="pagamento-cartao">
                        <h3>Dados do cartão de crédito</h3>

                        <label for="numero-cartao">Número do cartão</label>
                        <input type="text" id="numero-cartao" placeholder="0000 0000 0000 0000">

                        <label for="nome-cartao">Nome do titular</label>
                        <input type="text" id="nome-cartao" placeholder="Nome impresso no cartão">

                        <div class="campos-cartao">
                            <div>
                                <label for="validade-cartao">Validade</label>
                                <input type="text" id="validade-cartao" placeholder="MM/AA">
                            </div>
                            <div>
                                <label for="cvv-cartao">CVV</label>
                                <input type="password" id="cvv-cartao" placeholder="000">
                            </div>
                        </div>
                    </div>
                `;

            } else if (this.value === "dinheiro") {

                detalhes.innerHTML = `
                    <div class="pagamento-presencial">
                        <h3>Pagamento presencial</h3>
                        <p>Escolha quando deseja realizar o pagamento:</p>

                        <label>
                            <input type="radio" name="prazo-presencial" value="dia-consulta">
                            Pagar no dia da consulta
                        </label>

                        <label>
                            <input type="radio" name="prazo-presencial" value="tres-dias">
                            Pagar em até 3 dias
                        </label>
                    </div>
                `;

            }

        });

    });

    // Confirmar agendamento
    btnConfirmar.addEventListener("click", function () {

        const pagamento = document.querySelector('input[name="pagamento"]:checked');
        const prazo = document.querySelector('input[name="prazo-presencial"]:checked');

        localStorage.setItem("confirmacaoAgendamento", JSON.stringify({
            ...agendamento,
            formaPagamento: pagamento.value,
            prazoPresencial: prazo ? prazo.value : null,
            status: "Confirmado"
        }));

        alert("Agendamento confirmado com sucesso!");

    });

});
