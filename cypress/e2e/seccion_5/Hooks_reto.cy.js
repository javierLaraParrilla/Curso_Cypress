/// <reference types='Cypress' />

import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Reto de la función Hooks', () =>{
    let tiempo=1500
    beforeEach(() =>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.title().should('eq','OrangeHRM')
        cy.wait(tiempo)

        cy.get("[placeholder='Username']").should("be.visible").type("Admin")
        cy.wait(tiempo)
        cy.get("[placeholder='Password']").should('be.visible').type('admin123')
        cy.wait(tiempo)
        cy.get('.oxd-button').should('be.visible').click({force:true})
        cy.wait(tiempo)
    })

    after(() =>{
        cy.get('.oxd-userdropdown-tab').should('be.visible').click({force:true})
        cy.wait(tiempo)
        cy.get(':nth-child(4) > .oxd-userdropdown-link').should('be.visible').click({force:true})
        cy.wait(tiempo)
    })
    it('test uno', () =>{
      cy.xpath("//*[@id='app']/div[1]/div[1]/aside/nav/div[2]/ul/li[1]/a/span").should("be.visible").click()
      cy.wait(tiempo)
    })

    it('test dos', () =>{
      cy.xpath("//*[@id='app']/div[1]/div[1]/aside/nav/div[2]/ul/li[2]/a/span").should("be.visible").click()
      cy.wait(tiempo)
    })
})