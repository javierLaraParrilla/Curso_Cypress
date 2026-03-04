//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Manejo de los alias", () =>{

    it("Alias 1", () =>{
        cy.visit("https://testpages.herokuapp.com/apps/client-server-form-validation/")
        cy.title('eq','Validated Client Server Form | Test Pages')

        cy.get("[name='firstname']").should("be.visible").as("nom")
        cy.get("@nom").type("Javier")

        cy.get("[name='surname']").should("be.visible").as("apellido")
        cy.get("@apellido").type("Lara Parrilla")

        cy.get("[name='age']").should("be.visible").as("edad")
        cy.get("@edad").type("55")

        cy.get("[name='country']").should("be.visible").as("country")
        cy.get("@country").select("Spain")

        cy.get("[name='notes']").should("be.visible").as("notas")
        cy.get("@notas").type("Esto es una prueba")

        cy.get("[type='submit']").should("be.visible").click()
    })

})//Cierre de describe