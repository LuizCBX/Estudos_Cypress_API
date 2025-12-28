/// <reference types="cypress"/>
describe("Atualizar dispositivo", () => {
    it("Atualizar dispositivo com sucesso", () => {
        // 1. PAYLOAD DE CRIAÇÃO (POST)
        const dadosCriacao = {
            "name": "Luizin MacBook Pro 16 - Versão Antiga", // Nome original
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        };

        // 2. PAYLOAD DE ATUALIZAÇÃO (PUT)
        const dadosAtualizacao = {
            "name": "Luizin MacBook Pro 16 - Versão NOVA", // Novo Nome!
            "data": {
                "year": 2021, // Novo Ano!
                "price": 2499.99,
                "CPU model": "Apple M1 Max",
                "Hard disk size": "2 TB"
            }
        }; 

        // PASSO 1: CRIAR O RECURSO (POST)
        cy.request({
            method: "POST",
            url: "https://api.restful-api.dev/objects",
            body: dadosCriacao
        })
        .then((response) => {
            expect(response.status).to.equal(200);

            // 🛑 Captura o ID do item criado
            const IdUpdate = response.body.id;
            expect(IdUpdate).to.exist; 

            // PASSO 2: ATUALIZAR O RECURSO (PUT) - ENCADEDO AQUI
            cy.request({
                method: "PUT",
                url: `https://api.restful-api.dev/objects/${IdUpdate}`,
                body: dadosAtualizacao // 🛑 CORREÇÃO: Passando o novo payload
            })
            .then((responsePut) => {
                // Asserções para o PUT
                expect(responsePut.status).to.equal(200);

                // 🛑
                //  Verifica se o nome foi realmente atualizado no retorno da API
                expect(responsePut.body.name).to.equal(dadosAtualizacao.name);
                
                // Verifica se o ano foi atualizado
                expect(responsePut.body.data.year).to.equal(dadosAtualizacao.data.year);

                // Verifica se o ID original foi mantido
                expect(responsePut.body.id).to.equal(IdUpdate);
            });
        });
    });
});