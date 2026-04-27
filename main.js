document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-atividade');
    const nomeAtividadeInput = document.getElementById('nome-atividade');
    const notaAtividadeInput = document.getElementById('nota-atividade');
    const tbody = document.querySelector('table tbody');
    const mediaFinalValor = document.getElementById('media-final-valor');
    const mediaFinalResultado = document.getElementById('media-final-resultado');

    const atividades = []; // Array para armazenar o nome e a nota das atividades
    const notas = [];     // Array para armazenar apenas as notas para cálculo

    const notaMinimaAprovacao = 7; // Você pode ajustar este valor se necessário

    // Função para adicionar uma nova linha na tabela
    function adicionaLinha() {
        // Limpa o corpo da tabela para recriar todas as linhas
        tbody.innerHTML = ''; 

        for (let i = 0; i < atividades.length; i++) {
            const atividade = atividades[i];
            const nota = notas[i];
            
            const linha = document.createElement('tr');
            linha.innerHTML = `
                <td>${atividade}</td>
                <td>${nota}</td>
                <td class="status">${nota >= notaMinimaAprovacao ? '✅' : '❌'}</td>
            `;
            tbody.appendChild(linha);
        }
    }

    // Função para calcular a média final
    function calculaMediaFinal() {
        if (notas.length === 0) {
            return 0;
        }
        const somaDasNotas = notas.reduce((acc, nota) => acc + nota, 0);
        return somaDasNotas / notas.length;
    }

    // Função para atualizar a seção da média final
    function atualizaMediaFinal() {
        const mediaFinal = calculaMediaFinal();
        mediaFinalValor.textContent = mediaFinal.toFixed(1); // Exibe com uma casa decimal

        if (mediaFinal >= notaMinimaAprovacao) {
            mediaFinalResultado.textContent = 'Aprovado';
            mediaFinalResultado.classList.remove('reprovado');
            mediaFinalResultado.classList.add('aprovado');
        } else {
            mediaFinalResultado.textContent = 'Reprovado';
            mediaFinalResultado.classList.remove('aprovado');
            mediaFinalResultado.classList.add('reprovado');
        }
    }

    // Listener para o envio do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        const nomeAtividade = nomeAtividadeInput.value;
        const notaAtividade = parseFloat(notaAtividadeInput.value);

        // Validação simples para evitar atividades duplicadas pelo nome (opcional)
        if (atividades.includes(nomeAtividade)) {
            alert(`A atividade "${nomeAtividade}" já foi adicionada.`);
            return;
        }

        atividades.push(nomeAtividade);
        notas.push(notaAtividade);

        adicionaLinha();        // Recria as linhas da tabela
        atualizaMediaFinal();   // Recalcula e atualiza a média

        // Limpa os campos do formulário
        nomeAtividadeInput.value = '';
        notaAtividadeInput.value = '';
        nomeAtividadeInput.focus(); // Coloca o foco de volta no primeiro campo
    });

    // Chama a atualização inicial caso haja dados pré-existentes (não neste exemplo)
    // atualizaMediaFinal(); 
});