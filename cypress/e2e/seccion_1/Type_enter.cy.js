/// <reference types="Cypress" /> 

describe ("Functiones para Type", () =>{

    it("Type ENTER", () =>{
        cy.visit("https://www.google.com/")
        cy.title().should('eq','Google')
        cy.wait(1500)

        cy.get("[name='q']").type("cypress.io {enter}")//Escribe en el buscador y después pulsa en enter para hacer la búsqueda
        cy.wait(15000)
        cy.contains("a", "cypress.io").click()
    })
})//Cierre de describe