/// <reference types="cypress" />

describe('Buscar dispositivos', () => {

    //cenario01
    it('Buscar dispositivo existente', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/4'
        }).then((resposta) => {
            console.log('Minha resposta que esperei: ', resposta)

            expect(resposta.status).to.equal(200)
            expect(resposta.body.id).to.equal('4')
            expect(resposta.body.name).to.equal('Apple iPhone 11, 64GB')
        });
    });
    //cenario02
    it('Buscar dispositivo inexistente', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/xpto',
            failOnStatusCode: false
        }).then((respostaError) => {
            expect(respostaError.status).to.equal(404)
            expect(respostaError.body.error).to.equal('Oject with id=xpto was not found.')
        })

    })
}) // parametro e parametro anonimo