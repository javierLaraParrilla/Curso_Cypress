//Para que funcionen los comandos
/// <reference types="Cypress" /> 

import 'cypress-file-upload'
require('@4tw/cypress-drag-drop')
require('cypress-plugin-tab')

describe ("Campos de tipo fecha", () =>{

    it("Fecha uno", () =>{
        cy.visit("https://www.tutorialspoint.com/selenium/practice/date-picker.php")
        cy.title('eq','Selenium Practice - Date Picker')

        cy.get("#datetimepicker1").should("be.visible").click()
        cy.get(".open > .flatpickr-innerContainer > .flatpickr-rContainer > .flatpickr-days > .dayContainer > .today").click()
        cy.wait(1500)
        cy.get(".open > .flatpickr-time > :nth-child(1) > .numInput").type("13").type("{enter}")
    })

})//Cierre de describe