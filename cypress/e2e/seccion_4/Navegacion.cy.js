/// <reference types='Cypress' />

import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Navegación entre las páginas', () =>{
    it('Back, forward', () =>{
        let tiempo=500
        cy.visit('https://demoqa.com/')
        cy.title().should('eq','DEMOQA')
        cy.wait(tiempo)

        cy.get(':nth-child(1) > :nth-child(1) > .avatar > svg').should('be.visible').click({forze:true})
        cy.wait(tiempo)

        cy.get(':nth-child(1) > .element-list > .menu-list > #item-0').should('be.visible').click()
        cy.wait(tiempo)

        cy.go("back") //Retoceder
        cy.go("back")

        cy.go("forward") //Avanzar
        cy.go("forward")
    })
})