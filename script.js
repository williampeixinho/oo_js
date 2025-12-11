// Classe base (abstração)
class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }

    descricaoBase() {
        return `${this.nome} — R$ ${this.preco.toFixed(2)}`;
    }
}

// Produto físico
class ProdutoFisico extends Produto {
    constructor(nome, preco, peso, estoque) {
        super(nome, preco);
        this.peso = peso;
        this.estoque = estoque;
    }

    detalhes() {
        return `📦 PRODUTO FÍSICO
Nome: ${this.nome}
Preço: R$ ${this.preco.toFixed(2)}
Peso: ${this.peso} g
Estoque disponível: ${this.estoque} unidades
--------------------------------------------------------`;
    }
}

// Produto digital
class ProdutoDigital extends Produto {
    constructor(nome, preco, tamanhoMB, chaveAtivacao) {
        super(nome, preco);
        this.tamanhoMB = tamanhoMB;
        this.chaveAtivacao = chaveAtivacao;
    }

    detalhes() {
        return `💾 PRODUTO DIGITAL
Nome: ${this.nome}
Preço: R$ ${this.preco.toFixed(2)}
Tamanho do arquivo: ${this.tamanhoMB} MB
Chave de ativação: ${this.chaveAtivacao}
--------------------------------------------------------`;
    }
}

// Produto colecionável
class ProdutoColecionavel extends Produto {
    constructor(nome, preco, edicao, numeroSerie) {
        super(nome, preco);
        this.edicao = edicao;
        this.numeroSerie = numeroSerie;
    }

    detalhes() {
        return `🧩 PRODUTO COLECIONÁVEL
Nome: ${this.nome}
Preço: R$ ${this.preco.toFixed(2)}
Edição: ${this.edicao}
Número de Série: #${this.numeroSerie}
--------------------------------------------------------`;
    }
}

// Instâncias
const foneBluetooth = new ProdutoFisico("Fone Bluetooth Premium", 199.90, 180, 25);
const cursoOnlineJS = new ProdutoDigital("Curso de JavaScript Completo", 49.90, 1500, "JS-2025-KEY99");
const moedaRara = new ProdutoColecionavel("Moeda Comemorativa 100 Anos", 899.90, "Edição Especial", 5021);

// Função para exibir dados
function mostrar(produto) {
    console.log(produto.detalhes());
}

// Catálogo
console.log("\n=========== 🛒 CATÁLOGO DE PRODUTOS ===========\n");

mostrar(foneBluetooth);
mostrar(cursoOnlineJS);
mostrar(moedaRara);
