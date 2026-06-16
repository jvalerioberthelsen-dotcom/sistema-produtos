import { NextResponse } from "../../../node_modules/next/server";
import { Cliente } from "@/classes/Cliente";
import { clientes } from "@/data/clientes";

export async function GET() {
    return NextResponse.json(clientes);
}
export async function POST(request: Request) {
    const body = await request.json();

    const novoId = clientes.length + 1;

    const cliente = new Cliente(
        novoId,
        body.nome,
        body.email,
        body.telefone,
        body.senha
    );
    const erro = cliente.validar();

    if(erro){
        return NextResponse.json(
            {erro: erro},
            {status: 404}
        );
       } 
       clientes.push(cliente)

       return NextResponse.json(cliente, {status : 201})
    }

