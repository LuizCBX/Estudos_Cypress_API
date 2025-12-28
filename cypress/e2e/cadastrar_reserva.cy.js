/// <reference types="cypress"/>
import { faker } from '@faker-js/faker'
// hooks = funcao chamada em determinado momento

const gerador = require('../fixtures/reserva_utils')
const dados = require('../fixtures/cadastro_reserva.json')
const dadosAlterar = require ('../fixtures/update_reserva.json')

describe("Conexao login", () => {
    let senha_token

    before(() => {
        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                "username": "admin",
                "password": "password123"
            }
    }). then((resposta3) => {
            senha_token = resposta3.body.token
            console.log("Meu token:"+senha_token)
        })
    })

    it("Cadastrar reserva com sucesso - DADOS ALEATORIOS", () => {
        
        // const payload_aleatorio = {
        //     "firstname": faker.person.firstName(),
        //     "lastname": faker.person.lastName(),
        //     "totalprice": Number(faker.finance.amount({dec: 0})),
        //     "depositpaid": true,
        //     "bookingdates": {
        //         "checkin": "2019-08-15",
        //         "checkout": "2019-08-21"
        //     },
        //     "additionalneeds": "Não quero café"
        // }
        const payload_aleatorio = gerador.gerarReserva()

        cy.cadastrarReserva(payload_aleatorio).then((resposta3) => {
            expect(resposta3.status).to.equal(200)
            expect(resposta3.body.bookingid).not.be.NaN
            expect(resposta3.body.booking.firstname).to.equal(payload_aleatorio.firstname)
            expect(resposta3.body.booking.lastname).to.equal(payload_aleatorio.lastname)
            expect(resposta3.body.booking.totalprice).to.equal(payload_aleatorio.totalprice)
        })
    })

    it("Cadastrar reserva com sucesso", () => {
        cy.cadastrarNovaReserva(dados).then((resposta3) => {
            expect(resposta3.status).to.equal(200)
            expect(resposta3.body.booking.firstname).to.equal(dados.firstname)
        })
    })

    it("Cadastrar reserva sem enviar dados", () => {
        cy.cadastrarReserva().then((resposta3) => {
        expect(resposta3.status).to.equal(500)
        })      
    })  
    // POR ORGANIZACAO DEVERIA ESTAR EM OUTRO ARQUIVO (BOA PRATICA)
    // ALTERAR RESERVA
    it("Alterar reserva", () => {

        cy.cadastrarReserva(dados).then((resposta3) => {
            expect(resposta3.status).to.equal(200)

            const id_reserva = resposta3.body.bookingid

        cy.alterarReserva(id_reserva, dadosAlterar, senha_token).then((resposta3) => {
            expect(resposta3.status).to.equal(200)
            expect(resposta3.body.firstname).to.equal(dadosAlterar.firstname)
            const id_reserva = resposta3.body.bookingid
            })
        })
    })

    it("Deletar reserva", () => {
        cy.cadastrarReserva(dados).then((resposta3) => {
            expect(resposta3.status).to.equal(200)

            const id_reserva = resposta3.body.bookingid

        cy.deletarReserva(id_reserva, senha_token).then((resposta3) => {
                expect(resposta3.status).to.equal(201)
            })
        })
    })
})
