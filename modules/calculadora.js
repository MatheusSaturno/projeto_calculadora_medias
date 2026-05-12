// modules/Calculadora.js

export class Calculadora {
    constructor() {
        this.atividades = [];
        this.notas = [];
        this.imgAprovado = '<img src="./images/aprovado.png" alt="Emoji celebrando" />';
        this.imgReprovado = '<img src="./images/reprovado.png" alt="Emoji decepcionado" />';
        this.notaMinima = 7;
    }

    // Arrow Function para processar a adição
    adicionarAtividade = (nome, nota) => {
        if (this.atividades.includes(nome)) {
            alert(`A atividade: ${nome} já foi inserida`);
            return false;
        }

        this.atividades.push(nome);
        this.notas.push(nota);
        return true;
    }

    // Uso do método .reduce() conforme aula da ebac
    calcularMediaFinal = () => {
        const somaDasNotas = this.notas.reduce((acumulador, notaAtual) => acumulador + notaAtual, 0);
        return this.notas.length > 0 ? somaDasNotas / this.notas.length : 0;
    }

    obterLinhaHTML = (nome, nota) => {
        let linha = '<tr>';
        linha += `<td>${nome}</td>`;
        linha += `<td>${nota}</td>`;
        linha += `<td>${nota >= this.notaMinima ? this.imgAprovado : this.imgReprovado}</td>`;
        linha += '</tr>';
        return linha;
    }
}