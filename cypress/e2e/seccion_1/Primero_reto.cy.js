//Para que funcionen los comandos
/// <reference types="Cypress" /> 
require('cypress-plugin-tab')

describe ("Primer retro", () =>{

    it("Mi primer reto", () =>{
        cy.visit("https://demoqa.com/webtables")
        cy.title('eq','DEMOQA')

        //Añadir Name en el campo de búsqueda
        cy.get("#searchBox").should("be.visible").type("Cierra")
        cy.wait(1000)
        //Eliminar Name del campo de búsqueda
        cy.get("#searchBox").should("be.visible").clear()

        //Añadir un nuevo usuario
        cy.get("#addNewRecordButton").should("be.visible").click()
        cy.wait(1500)
        cy.get("#firstName").should("be.visible").type("Javier").tab().type("Lara").
                    tab().type("javier@gmail.com").tab().type("24").tab().type("15000").tab().type("QA")

        cy.get("#submit").should("be.visible").click()

        //Editar usuario
        cy.get("#edit-record-3").should("be.visible").click()
        cy.get("#salary").should("be.visible").clear()
        cy.get("#salary").should("be.visible").type("25000")
        cy.get("#submit").should("be.visible").click()

        //Eliminar usuario
        cy.get("#delete-record-3").should("be.visible").click()
    })

})//Cierre de describe