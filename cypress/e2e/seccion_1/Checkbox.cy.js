//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');

describe ("Pruebas con Checkbox", () =>{

    it("Checkbox", () =>{
        cy.visit("https://selenium.qabible.in/check-box-demo.php")
        cy.title('eq','Obsqura Testing')
        cy.wait(1500)   
                                                                //Comprobar si ha chequeado todos en este caso
        cy.get("[type='checkbox'").should("be.visible").check().should("be.checked")
        cy.wait(1500)
        cy.get("[type='checkbox'").should("be.visible").uncheck().should("not.be.checked")

        cy.get("#gridCheck").should("be.visible").check()
        cy.xpath("//*[@id='check-box-four']").should("be.visible").check()
    })

    it.only("RadioButtons", () =>{
        cy.visit("https://selenium.qabible.in/radio-button-demo.php")
        cy.title('eq',"Obsqura Testing")

        cy.get(":nth-child(1) > [name='inlineRadioOptions']").should("be.visible").click()

    })

})//Cierre de describe