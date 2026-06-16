import { NextResponse } from "next/server";
import { Cliente } from "@/classes/Cliente";
import {clientes} from "@/data/clientes";

type Params = {
    params: Promise <{
        id: string;
    }>;
};
export async function GET(request : Request, {params} : Params) {
    const {id} = await params;
    const clienteid = Number(id);

    if(isNaN(clienteid)){
        return NextResponse.json(
            {erro : "id invalido"},
            {status: 404}
        );
    }
    const cliente = clientes.find((cliente) => cliente.id === clienteid );
    
        if(!cliente){
             return NextResponse.json(
                {erro: "cliente nao encontrado"},
                { status: 404}
             );
        }
    
        return NextResponse.json;
    }
    
    export async function PUT(request:  Request,{params}: Params) {
        const {id} = await params;
        const clienteid = Number(id);
    
        if (isNaN(clienteid)) {
            return NextResponse.json (
                { erro: "id invalido" },
                { status: 404}
            );
        }
    
}