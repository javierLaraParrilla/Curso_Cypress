//Para que funcionen los comandos
/// <reference types="Cypress" />

import 'cypress-file-upload'
require('@4tw/cypress-drag-drop')

describe ("Cypress eventos Mouse", () =>{

    it("Drag and Drop (arrastrar y soltar un elemento)", () =>{
        cy.visit("https://the-internet.herokuapp.com/drag_and_drop")
        cy.title('eq','The Internet')
        cy.wait(1500)

        cy.get("#column-a").drag("#column-b",{force:true})
    })

    it("Desplegable", () =>{
        cy.visit("https://www.way2automation.com/")
        cy.title('eq','Get Online Selenium Certification Course | Way2Automation')
        cy.wait(1500)

        cy.contains("All Courses").click()
    })

    it.only("Sliders", () =>{
        cy.visit("https://www.tutorialspoint.com/selenium/practice/slider.php")
        cy.title('eq','Selenium Practice - Slider')
        cy.wait(1500)

        cy.get("#ageInputId").invoke('attr','value','80').trigger("input")
    })
    

})//Cierre de describe