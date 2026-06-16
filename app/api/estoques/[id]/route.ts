import { NextResponse } from "next/server";
import { Estoque } from "@/classes/Estoque";
import {estoques} from "@/data/estoques";
import { constants } from "buffer";

type Params = {
    params: Promise<{
        id: string;
    }>;
};
export async function GET(request: Request, {params} : Params) {
    const {id} = await params;
    const produtoId = Number(id);

    if (isNaN(produtoId)) {
        return NextResponse.json (
            { erro: "id invalido" },
            { status: 404}
        );
    }

    const estoque = estoques.find((estoque) => estoque.id === produtoId );

    if(!estoque){
         return NextResponse.json(
            {erro: "estoque nao encontrado"},
            { status: 404}
         );
    }

    return NextResponse.json;
}

export async function PUT(request:  Request,{params}: Params) {
    const {id} = await params;
    const produtoId = Number(id);

    if (isNaN(produtoId)) {
        return NextResponse.json (
            { erro: "id invalido" },
            { status: 404}
        );
    }

    const body = await request.json();

    const indiceEstoque = estoques.findIndex((estoque) => estoque.id === produtoId );

    if(indiceEstoque === -1){
        return NextResponse.json(
            {erro: "produto nao encontrado"},
            {status: 404}
        );
    }

    const estoqueAtualizado = new Estoque(
        produtoId,
        body.localizacao,
        Number(body.quantidade),
        Number(body.estoqueMinimo),
        body.localizacao
    );

    const erro = estoqueAtualizado.validar();

    if(erro) {
        return NextResponse.json(
            { erro },
            {status: 404}
        );
    }

    estoques[indiceEstoque] = estoqueAtualizado;

    return NextResponse.json(estoqueAtualizado, {status : 200});
}

export async function DELETE(request: Request, {params}: Params) {
    const {id} = await params;
    const produtoId = Number(id);

    if(isNaN(produtoId)){
        return NextResponse.json(
            {erro : "id invalido"},
            {status : 404}
        );
    }

    const indiceEstoque = estoques.findIndex((estoque) => estoque.id === produtoId);

    if(indiceEstoque === -1){
        return NextResponse.json(
            {erro : "produto nao encontrado"},
            {status : 404}
        );
    }

    estoques.splice(indiceEstoque, 1);

    return NextResponse.json(
        {mensagem : "produto excluido com sucesso!"},
        {status : 200}
    );
}