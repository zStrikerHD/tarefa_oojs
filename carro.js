function Carro(modelo) {
    this.modelo = modelo;
}

function Porsche(modelo, ano, valor) {
    this.ano = ano;
    let _valor = valor;

    this.getValor = function() {
        return _valor
    }

    this.setValor = function(preco) {
        if(typeof preco === 'number') {
            _valor = preco
        }
    }

    this.aumento = function() {
        const novoValor = _valor * 1.7;
        _valor = novoValor
    }

    Carro.call(this, modelo);
}

function Ferrari(modelo) {
    Porsche.call(this, modelo, "ferrari", 15000)

    this.aumento = function() {
        const novoValor = this.getValor() * 1.5;
        this.setValor(novoValor);
    }
}

const carro1 = new Porsche("kaiene", 2025, 10000);
const carro2 = new Ferrari("spyder");
const carro3 = new Porsche("911 Turbo", 2024, 200000);

carro1.aumento();
console.log(carro1.getValor());

carro2.aumento();
console.log(carro2.getValor());

carro3.aumento();
console.log(carro3.getValor());