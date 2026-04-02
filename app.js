/*
Objetivo: arquivo responsável pela criação da API do projeto de Estados e Cidades.
Data: 01/04/2026.
Autor: Estephano Borovicz.
Versão: 1.0.1.4.2026
*/

/*
Para configurar a API:
Instalar o EXPRESS -> npm install express --
    Dependência para configurar e utilizar o protocolo HTTP para criar a API.
Instalar o CORS    -> npm install cors --save
    Dependência para configurar as permissões de acesso da API.
*/

//import das dependências para criar a API.
//const express = require('express')
//const cors = require ('cors')

import './modulos/funcoes.js'
import express from "express";
import cors from "cors";
import {
    getCapitalEstado, getCapitalPais, getCidades, getDadosEstado,
    getEstadosRegiao, getListaDeEstados
} from './modulos/funcoes.js';

//criando um objeto do express para criar a API
const app = express()

//configurando o cors. No HEADER -> origem, destino, métodos, tipagem de dados.
const corsOptions = {
    origin: ['*'], //configuração de origem da requisição (IP ou domínio), todos os ips que terão acesso a API.
    methods: 'GET', //configuração dos métodos que serão utilizados na API.
    allowedHeaders: ['Content-type', 'Authotization'] //configurações de permissões.
    //tipo de dados, autorização de acesso
}

//aplica as configurações do CORS no app (express).
app.use(cors(corsOptions))

//response ->resposta do back-end, request -> requisição do front-end

//Endpoint para listar os estados.
//Endpoint -> versão, nome do projeto ou da empresa.
app.get('/v1.0.1.4.2026/SENAI/estados', function (request, response) {

    let estados = getListaDeEstados()

    response.status(200) //requisição bem-sucedida.
    response.json(estados)

})

app.get('/v1.0.1.4.2026/SENAI/dados/estado/:uf', function (request, response) {

    let sigla = request.params.uf
    let estado = getDadosEstado(sigla)

    if (estado) {
        response.status(200)
        response.json(estado)
    } else {
        response.status(404)
        response.json({ "message": "Nenhum estado encontrado" })
    }
})

app.get('/v1.0.1.4.2026/SENAI/capital/estado/:uf', function (request, response) {

    let sigla = request.params.uf
    let capital = getCapitalEstado(sigla)

    if (capital) {
        response.status(200)
        response.json(capital)
    } else {
        response.status(404)
        response.json({ "message": "Nenhum estado encontrado" })
    }
})

app.get('/v1.0.1.4.2026/SENAI/estados/regiao/:regiao', function (request, response) {

    let regiao = request.params.regiao
    let dadosDosEstadosPorRegiao = getEstadosRegiao(regiao)

    if (dadosDosEstadosPorRegiao) {
        response.status(200)
        response.json(dadosDosEstadosPorRegiao)
    } else {
        response.status(404)
        response.json({ 'message': 'nenhuma região encontrada' })
    }
})

app.get('/v1.0.1.4.2026/SENAI/cidades/estado/:uf', function (request, response) {

    let uf = request.params.uf
    let cidades = getCidades(uf)

    if (cidades) {
        response.status(200)
        response.json(cidades)
    } else {
        response.status(404)
        response.json({ 'message': 'nenhuma UF encontrada' })
    }
})

app.get('/v1.0.1.4.2026/SENAI/capital/pais/brasil', function (request, response) {

    let capitalPais = getCapitalPais()

    if (capitalPais) {
        response.status(200)
        response.json(capitalPais)
    } else {
        response.status(404)
        response.json({ 'message': 'nenhum país encontrado' })
    }
})

app.get('/v1.0.1.4.2026/SENAI/help', function (request, response) {

    let docAPI = {
        'api-description': 'API para manipular dados de estados e cidades',
        'date': '2026-04-02',
        'developer': 'Estephano Borovicz Bisneto',
        'version': '1.0.1.4.2026',
        'endpoints': [
            {
                'rota1': '/v1.0.1.4.2026/SENAI/estados',
                'description': 'retorna a lista de todos os estados'
            },
            {
                'rota2': '/v1.0.1.4.2026/SENAI/dados/estado/sp',
                'description': 'retorna dados de um estado pelo parâmetro UF'
            },
            {
                'rota3': '/v1.0.1.4.2026/SENAI/capital/estado/sp',
                'description': 'retorna a capital do estado pelo parâmetro "UF"'
            },
            {
                'rota4': '/v1.0.1.4.2026/SENAI/estados/regiao/sudeste',
                'description': 'retorna os Estados em função do parâmetro "regiao"'
            },
            {
                'rota5': '/v1.0.1.4.2026/SENAI/cidades/estado/sp',
                'description': 'retorna a lista de Estados em função do parâmetro "UF"'
            },
            {
                'rota6': '/v1.0.1.4.2026/SENAI/capital/pais/brasil',
                'description': 'retorna as capitais do brasil ao longo do tempo'
            }
        ]
    }

    if (docAPI) {
        response.status(200)
        response.json(docAPI)
    } else {
        response.status(404)
    }
})

//start da api (aguardando requisições)
app.listen(8080, function () {
    console.log('API aguardando novas requisições...')
})