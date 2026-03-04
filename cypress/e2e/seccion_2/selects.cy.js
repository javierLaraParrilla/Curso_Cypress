//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');

describe ("", () =>{

    it("Selects", () =>{
        cy.visit("https://www.google.com/?hl=es")
        cy.title('eq','Google')

        cy.get("[name='q']").should("be.visible").type("Ferrari").type("{enter}")
        //cy.get("#mdzGzd > .wM6W7d > span").should("be.visible").click()
    })

})//Cierre de describe