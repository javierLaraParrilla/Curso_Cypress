//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Referencias a Windows", () =>{

    it("Windows document", () =>{
        cy.visit("https://testsheepnz.github.io/random-number.html")
        cy.title('eq','The Number Game')

        cy.wait(1500)

        cy.document().should("have.property","charset").and('eq','UTF-8')
    })

    it.only("Windows URL", () =>{
        cy.visit("https://testsheepnz.github.io/random-number.html")
        cy.title('eq','The Number Game')

        cy.wait(1500)

        cy.url().should("include","random-number.html")
        cy.url().should("eq","https://testsheepnz.github.io/random-number.html")
    })

})//Cierre de describe