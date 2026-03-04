/// <reference types='Cypress' />

import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Reto para el uso de Customs', () =>{
    let tiempo=1500
    beforeEach(() =>{
        cy.visit('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php')
        cy.title().should('eq','Selenium Practice - Student Registration Form')
        cy.wait(tiempo)
    })
    it('Demo uno', () =>{
        cy.reto_Custom("12345","javier@gmail.com","123456789","2001-04-16","Esto es de prueba")
    })
})