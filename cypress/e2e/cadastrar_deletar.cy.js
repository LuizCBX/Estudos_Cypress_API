/// <reference types="cypress"/>

describe("Cadastrar dispositivo", () => {
    it("Cadastrar dispositivo para deletar", () => {
        const payload = {
            "name": "Luizin MacBook Pro 16",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        } 

        // 1. REQUISIÇÃO POST (CRIAR)
        cy.request({
            method: "POST",
            url: "https://api.restful-api.dev/objects",
            body: payload
        })
        .then((retorno) => {
            // Asserções para o POST
            expect(retorno.status).to.equal(200);

            // 🛑 CORREÇÃO PRINCIPAL: CAPTURA DO ID
            const ItemId = retorno.body.id; 
            
            // Asserções de Qualidade
            expect(ItemId).to.exist; 
            expect(ItemId).not.to.be.empty; 

            // 2. REQUISIÇÃO DELETE (DELETAR) - Deve estar encadeada AQUI
            cy.request({
                method: "DELETE",
                url: `https://api.restful-api.dev/objects/${ItemId}`, // 🛑 CORREÇÃO: Usar template string para formar a URL completa
            })
            .then((retorno) => {
                // Asserção do DELETE
                // Geralmente o DELETE retorna 200, 202 ou 204 (No Content)
                expect(retorno.status).to.be.oneOf([200, 202, 204]); 
                
                // O body do DELETE geralmente retorna uma mensagem de sucesso, vamos verificar se não está vazio
                expect(retorno.body).not.to.be.empty; 
            });
        });
    }); 
});