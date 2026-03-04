/// <reference types='Cypress' />

import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Comandos personalizados', () =>{
    let tiempo=1500
    beforeEach(() =>{
        cy.visit('https://demoqa.com/text-box')
        cy.title().should('eq','DEMOQA')
        cy.wait(tiempo)
    })
    it('Demo uno', () =>{
        cy.Texto_visible("#userName","Javier")
        cy.Texto_visible("#userEmail","javier@gmail.com")
    })

    it.only('Demo dos', () =>{
        cy.Bloque_ToolsQA("javier","javier@gmail.com","esto es una prueba")
    })
})