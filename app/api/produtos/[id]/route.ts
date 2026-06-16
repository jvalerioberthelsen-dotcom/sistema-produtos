import { NextResponse } from "next/server";
import { Produto } from "@/classes/Produto";
import {produtos} from "@/data/produtos";
import { constants } from "buffer";

type Params = {
    params: Promise<{
        id: string;
    }>;
};
export async function GET(request: Request, {params} : Params) {
    const {id} = await params;
    const produtoid = Number(id);

    if (isNaN(produtoid)) {
        return NextResponse.json (
            { erro: "id invalido" },
            { status: 404}
        );
    }

    const produto = produtos.find((produto) => produto.id === produtoid );

    if(!produto){
         return NextResponse.json(
            {erro: "produto nao encontrado"},
            { status: 404}
         );
    }

    return NextResponse.json;
}

export async function PUT(request:  Request,{params}: Params) {
    const {id} = await params;
    const produtoid = Number(id);

    if (isNaN(produtoid)) {
        return NextResponse.json (
            { erro: "id invalido" },
            { status: 404}
        );
    }

    const body = await request.json();

    const indiceProduto = produtos.findIndex((produto) => produto.id === produtoid );

    if(indiceProduto === -1){
        return NextResponse.json(
            {erro: "produto nao encontrado"},
            {status: 404}
        );
    }

    const produtoAtualizado = new Produto(
        produtoid,
        body.nome,
        Number(body.preco),
        Number(body.quantidade)
    );

    const erro = produtoAtualizado.validar();

    if(erro) {
        return NextResponse.json(
            { erro },
            {status: 404}
        );
    }

    produtos[indiceProduto] = produtoAtualizado;

    return NextResponse.json(produtoAtualizado, {status : 200});
}

export async function DELETE(request: Request, {params}: Params) {
    const {id} = await params;
    const produtoid = Number(id);

    if(isNaN(produtoid)){
        return NextResponse.json(
            {erro : "id invalido"},
            {status : 404}
        );
    }

    const indiceProduto = produtos.findIndex((produto) => produto.id === produtoid);

    if(indiceProduto === -1){
        return NextResponse.json(
            {erro : "produto nao encontrado"},
            {status : 404}
        );
    }

    produtos.splice(indiceProduto, 1);

    return NextResponse.json(
        {mensagem : "produto excluido com sucesso!"},
        {status : 200}
    );
}