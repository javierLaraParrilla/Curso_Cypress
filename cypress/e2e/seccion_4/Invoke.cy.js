//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');

describe ("Manejo de Invoke", () =>{

    it("Invoke text", () =>{
        cy.visit("https://testpages.herokuapp.com/apps/client-server-form-validation/")
        cy.title('eq','Validated Client Server Form | Test Pages')

        //Usar el invoke para validar el texto que aparece en la web
        cy.get(".td-content > :nth-child(7)").invoke("text").as("info")
        cy.get("@info").should("contain","The information will be submitted to the server if it passes client side validation.")

        //Validar que estamos en el campo First name, y entonces rellenarlo
        cy.xpath("/html/body/div/div/div/main/div/div[2]/form/label[1]").invoke("text").as("title_name")
        cy.get("@title_name").should("contain","First name").then(() => {
            cy.wait(1500)
            cy.get("[name='firstname']").type("Javier")
        })

    })

    it("Invoke estilos", () =>{
        cy.visit("https://testpages.herokuapp.com/apps/client-server-form-validation/")
        cy.title('eq','Validated Client Server Form | Test Pages')

        cy.get("[for='firstname']").invoke("attr","style","color:Blue")

    })

    it("Invoke Ocultar y mostrar", () =>{
        cy.visit("https://testpages.herokuapp.com/apps/client-server-form-validation/")
        cy.title('eq','Validated Client Server Form | Test Pages')

        //Ocultar
        cy.get("[for='firstname']").invoke("hide")
        cy.wait(1500)
        cy.get("#firstname").invoke("hide")
        cy.wait(1500)

        //Mostrar
        cy.get("[for='firstname']").invoke("show")
        cy.wait(1500)
        cy.get("#firstname").invoke("show")

    })

    it.only("Invoke Ocultar y mostrar Reto", () =>{
        cy.visit("https://testpages.herokuapp.com/apps/client-server-form-validation/")
        cy.title('eq','Validated Client Server Form | Test Pages')

        cy.get("[for='surname']").invoke("hide")
        cy.get("#surname").invoke("hide")
        cy.wait(1500)

        cy.get("[name='firstname']").should("be.visible").type("Javier").then(() =>{
            cy.get("[for='surname']").invoke("show")
            cy.get("#surname").invoke("show")
        })
    })


})//Cierre de describe