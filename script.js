class Parquimetro {
    constructor() {
        this.tabelaPrecos = [
            { valor: 3.00, minutos: 120 },
            { valor: 2.00, minutos: 60 },
            { valor: 1.00, minutos: 30 }
        ];
    }

    calcularTempo(valorInserido) {
        const valorMinimo = 1.00;
        if (valorInserido < valorMinimo) {
            return { error: `Valor insuficiente, o valor mínimo é R$ 1,00.` };
        }

        let centavos = Math.round(valorInserido * 100);
        let minutosTotais = 0;
        let centavosUsados = 0;

        for (const faixa of this.tabelaPrecos) {
            const valorFaixaCentavos = Math.round(faixa.valor * 100);
            const quantidade = Math.floor((centavos - centavosUsados) / valorFaixaCentavos);

            if (quantidade > 0) {
                minutosTotais += quantidade * faixa.minutos;
                centavosUsados += quantidade * valorFaixaCentavos;
            }
        }

       
        const trocoCentavos = centavos - centavosUsados;

        return {
            minutos: minutosTotais,
            troco: (trocoCentavos / 100).toFixed(2)
        };
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const meuParquimetro = new Parquimetro();

    const inputValor = document.getElementById('valorInserido');

    const btnCalcular = document.getElementById('btnCalcular');

    const resultadoDiv = document.getElementById('resultadoDiv');

    btnCalcular.addEventListener('click', () => {
        const raw = inputValor.value.trim();
        const valor = parseFloat(raw.replace(',', '.'));

        if (isNaN(valor) || valor <= 0) {
            resultadoDiv.textContent = 'Por favor, insira um valor válido em Reais.';
            resultadoDiv.className = 'error';
            return;
        }

        const resultado = meuParquimetro.calcularTempo(valor);

        if (resultado.error) {
            resultadoDiv.textContent = resultado.error;
            resultadoDiv.className = 'error';
        } else {
            resultadoDiv.textContent = `Tempo de permanência: ${resultado.minutos} minutos. Troco: R$ ${resultado.troco}`;
            resultadoDiv.className = 'success';
        }
    })
});