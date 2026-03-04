//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Introducción a los asserts", () =>{

    it("Demo de los Asserts", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title('eq','DEMOQA')
        cy.wait(1000)
                            //Es visible el campo?
        cy.get("#firstName").should("be.visible").type("Juan")
        cy.get("#lastName").should("be.visible").type("Perez")
        cy.get("#userEmail").should("be.visible").should("be.enabled").type("javier@gmail.com")
    })                                             //Esta habilitado?

})//Cierre de describe