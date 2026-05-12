// main.js
import { Calculadora } from './modules/Calculadora.js';

const form = document.getElementById('form-atividade');
const corpoTabela = document.querySelector('tbody');
const calc = new Calculadora();

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputNomeAtividade = document.getElementById('nome-atividade');
    const inputNotaAtividade = document.getElementById('nota-atividade');

    // Tenta adicionar a atividade
    const sucesso = calc.adicionarAtividade(inputNomeAtividade.value, parseFloat(inputNotaAtividade.value));

    if (sucesso) {
        // Atualiza a tabela
        corpoTabela.innerHTML += calc.obterLinhaHTML(inputNomeAtividade.value, inputNotaAtividade.value);

        // Atualiza a média final na tela
        atualizarMediaFinal();
    }

    inputNomeAtividade.value = '';
    inputNotaAtividade.value = '';
});

const atualizarMediaFinal = () => {
    const mediaFinal = calc.calcularMediaFinal();

    document.getElementById('media-final-valor').innerHTML = mediaFinal.toFixed(2);
    const resultadoElemento = document.getElementById('media-final-resultado');

    if (mediaFinal >= calc.notaMinima) {
        resultadoElemento.innerHTML = '<span class="resultado aprovado">Aprovado</span>';
    } else {
        resultadoElemento.innerHTML = '<span class="resultado reprovado">Reprovado</span>';
    }
};