/*
Objetivo: este módulo cria as funções requisitadas 
Data: 18/03/26
Versão: 1.0.18.3
*/

import { listaDeEstados } from "./estados_cidades.js"

function getListaDeEstados() {

    let ufs = []

    listaDeEstados.estados.forEach(function (itemSigla) {
        ufs.push(itemSigla.sigla)
    })

    let listaDeTodosOsEstadosDoBrasil = { "uf": ufs, "quantidade": ufs.length }

    return listaDeTodosOsEstadosDoBrasil
}

function getDadosEstado(sigla) {

    let dadosDoEstadoPorPesquisa = false

    listaDeEstados.estados.forEach(function (itemEstado) {
        if (sigla.toUpperCase() == itemEstado.sigla.toUpperCase()) {
            dadosDoEstadoPorPesquisa = { "uf": itemEstado.sigla, "descricao": itemEstado.nome, "capital": itemEstado.capital, "regiao": itemEstado.regiao }
        }
    })
    return dadosDoEstadoPorPesquisa
}

function getCapitalEstado(sigla) {

    let dadosDaCapitalPorPesquisa = false

    listaDeEstados.estados.forEach(function (itemEstado) {
        if (itemEstado.sigla.toUpperCase() == sigla.toUpperCase()) {
            dadosDaCapitalPorPesquisa = { 'uf': itemEstado.sigla, 'descricao': itemEstado.nome, 'capital': itemEstado.capital }
        }
    })
    return dadosDaCapitalPorPesquisa
}

function getEstadosRegiao(regiao) {

    let estadosPorRegiao = []
    let dadosDosEstadosPorRegiao = false

    listaDeEstados.estados.forEach(function (itemEstado) {
        if (regiao.toUpperCase() == itemEstado.regiao.toUpperCase()) {
            estadosPorRegiao.push({ uf: itemEstado.sigla, descricao: itemEstado.nome })
        }
    })

    if (estadosPorRegiao.length > 0) {
        dadosDosEstadosPorRegiao = { regiao: regiao.toUpperCase(), estados: estadosPorRegiao }
        return dadosDosEstadosPorRegiao
    }

    return dadosDosEstadosPorRegiao
}

function getCapitalPais() {
    let capitalPais = {}
    let capitais = []

    listaDeEstados.estados.forEach(function (itemEstado) {
        if (itemEstado.capital_pais != null) {
            capitais.push({
                capital_atual: itemEstado.capital_pais.capital,
                uf: itemEstado.sigla, descricao: itemEstado.nome,
                capital: itemEstado.capital, regiao: itemEstado.regiao,
                capital_pais_ano_inicio: itemEstado.capital_pais.ano_inicio,
                capital_pais_ano_termino: itemEstado.capital_pais.ano_fim
            })
        }
    })
    capitalPais = { capitais: capitais }
    return capitalPais
}

function getCidades(sigla) {
    let cidades = false
    listaDeEstados.estados.forEach(function (itemEstado) {
        if (sigla.toUpperCase() == itemEstado.sigla.toUpperCase()) {
            let nomeCidades = []
            itemEstado.cidades.forEach(function (itemCidade) {
                nomeCidades.push(itemCidade.nome)
            })
            cidades = { uf: itemEstado.sigla, descricao: itemEstado.nome, quantidade_cidades: nomeCidades.length, cidades: nomeCidades }
        }
    })
    return cidades
}

export { getListaDeEstados, getDadosEstado, getCapitalEstado, getEstadosRegiao, getCapitalPais, getCidades }
