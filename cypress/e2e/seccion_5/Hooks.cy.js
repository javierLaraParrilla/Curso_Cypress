/// <reference types='Cypress' />

import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Hooks ejemplos', () =>{
    let tiempo=500
    beforeEach(() =>{
        cy.visit('https://selenium.qabible.in/check-box-demo.php')
        cy.title().should('eq','Obsqura Testing')
        cy.wait(tiempo)
    })
    it('Test uno', () =>{
        cy.get(".form-check > input").check().should("be.checked")
        cy.wait(tiempo)
    })

    it('Test dos', () =>{
        cy.get(".form-check > input").uncheck().should("not.be.checked")
        cy.wait(tiempo)
    })
})