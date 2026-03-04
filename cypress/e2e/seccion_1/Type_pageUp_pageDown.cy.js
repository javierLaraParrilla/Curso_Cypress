/// <reference types="Cypress" /> 

describe ("Ejemplo de Type pageUp, pageDown", () =>{

    it.only("Type pageUp primero", () =>{ //Usando .only hacemos que solo ejecute las iteraciones que contengan ese comando
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pageup}")
        cy.wait(2000)
    })

    it("Type pageDown", () =>{
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pagedown}")
        cy.wait(2000)
    })

        it("Type pageDown", () =>{
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pagedown}")
        cy.wait(2000)
    })

        it("Type pageDown", () =>{
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pagedown}")
        cy.wait(2000)
    })

        it("Type pageDown", () =>{
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pagedown}")
        cy.wait(2000)
    })

        it.only("Último pageDown", () =>{
        cy.visit("https://demoqa.com/text-box")
        //cy.title().should('eq','DEMOQA')
        cy.wait(1000)

        cy.get("#userName").type("{pagedown}")
        cy.wait(2000)
    })
})//Cierre de describe