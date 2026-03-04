//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Alertas en cypress", () =>{

    it("Alerta 1", () =>{
        cy.visit("https://www.tutorialspoint.com/selenium/practice/alerts.php")
        cy.title('eq','Selenium Practice - Alerts')

        cy.get(":nth-child(5) > .btn").should("be.visible").click()
    })

})//Cierre de describe