export class Cliente {
    id: number;
    nome: string;
    email: string;
    telefone: string;
    senha:	string;

    constructor(id:number, nome: string,email: string, telefone: string, senha: string){
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.senha = senha;
    }

    validar(): string | null {
        if(!this.nome || this.nome.trim() === ""){
            return "o nome do cliente e obrigatorio"
        }
        if(!this.email || this.email.trim() === ""){
            return "o email do cliente e obrigatorio"
        }
        if(!this.telefone || this.telefone.trim() === ""){
            return "o telefone do cliente e obrigatorio"
        }
         if(!this.senha || this.senha.trim() === ""){
            return "a senha do cliente e obrigatorio"
    }
    return null;
}

}