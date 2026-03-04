//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');
describe ("Selectores", () =>{

    it("Selectores por atributos", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title("eq","DEMOQA")

        cy.get("[placeholder='First Name']").should("be.visible").type("Javier")
    })

    it("Selectores por Xpath", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title("eq","DEMOQA")

        //cy.xpath("//*[@id='userEmail']").should("be.visible").type("Javier")
        cy.xpath("//*[@id='userEmail']").should("be.visible").type("javier@gmail.com")
    })

    it("Selectores por Contains", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title("eq","DEMOQA")

        cy.get(".custom-control-label").contains("Female").click()
    })

    it.only("Selectores por Selectors", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title("eq","DEMOQA")

        cy.get("#userNumber").should("be.visible").type("123456789")
    })
})//Cierre de describe