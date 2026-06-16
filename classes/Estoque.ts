export class Estoque {
    id:number;	
    produtoId:number;
    quantidade:number;
    estoqueMinimo:number;
    localizacao:string;

    constructor(id:number, produtoId: number,quantidade: number, estoqueMinimo: number, localizacao: string){
        this.id = id;
        this.produtoId = produtoId;
        this.quantidade = quantidade;
        this.estoqueMinimo = estoqueMinimo;
        this.localizacao = localizacao;
    }

    validar(): string | null {
        if(this.produtoId <= 0){
            return "o id do produto e obrigatorio"
        }
        if(this.quantidade <= 0){
            return "a quantidade do estoque e obrigatorio"
        }
        if(this.estoqueMinimo <= 0){
            return "o estoque minimo e obrigatorio"
        }
         if(!this.localizacao || this.localizacao.trim() === ""){
            return "a localizacao e obrigatorio"
    }
    return null;
}

}