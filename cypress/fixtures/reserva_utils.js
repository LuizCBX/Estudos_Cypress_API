import { faker } from "@faker-js/faker"

export function gerarReserva(){
    return {
        "firstname": faker.person.firstName(),
        "lastname": faker.person.lastName(),
        "totalprice": Number(faker.finance.amount({dec: 0})),
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2019-08-15",
            "checkout": "2019-08-21"
        },
        "additionalneeds": "Não quero café"
    }
}