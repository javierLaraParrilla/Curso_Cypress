//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe ("Configuración y uso de los snippets", () =>{

    it("Snippet uno", () =>{
        let tiempo = 1500
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get('[type="text"]').should('be.visible').type('Demo')
        cy.wait(tiempo)
    })

})//Cierre de describe