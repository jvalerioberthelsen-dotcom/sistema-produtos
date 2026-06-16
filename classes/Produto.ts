export class Produto {
    id: number;
    nome: string;
    preco: number;
    quantidade: number;

    constructor(id: number, nome: string,preco: number,quantidade: number) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    validar(): string | null {
        if(!this.nome || this.nome.trim() === "") {
            return "O nome dp produto e obrigatorio";
        }
        if(this.preco <= 0){
            return "o preço deve ser maior que zero";
        }
        if(this.quantidade < 0){
            return "a quantidade nao pode ser negativa";
        }
        return null;
    }
}