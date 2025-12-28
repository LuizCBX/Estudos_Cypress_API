/// <reference types="cypress"/>

describe("Cadastrar dispositivo", () => {
    it("Cadastrar dispositivo com sucesso", () => {
        const dado = {
        "name": "Luizin MacBook Pro 16",
        "data": {
            "year": 2019,
            "price": 1849.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB"
        }
    }

    cy.request({
        method: "POST",
        url: "https://api.restful-api.dev/objects",
        body: dado
    })
        .then((respostaCad) => {
            expect(respostaCad.status).to.equal(200)
            expect(respostaCad.body.id).not.to.empty
            expect(respostaCad.body.createdAt).not.to.empty
            expect(respostaCad.body.name).to.equal(dado.name)
        })
    })
}) 