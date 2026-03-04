//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Opciones de Click", () =>{

    it("Click sencillo", () =>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title('eq','OrangeHRM')

        cy.get("input[name='username']").should("be.visible").type("Admin")
        cy.get("input[name='password']").should("be.visible").type("admin123")
        cy.get(".oxd-button").click()

    })

    it("Click Force true", () =>{ //Hacer click forzado
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title('eq','OrangeHRM')

        cy.get("input[name='username']").should("be.visible").type("Admin")
        cy.get("input[name='password']").should("be.visible").type("admin123")
        cy.get(".oxd-button").click({force:true})

    })

     it.only("Click por coordenadas (x,y)", () =>{ //Hacer click forzado
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title('eq','OrangeHRM')

        cy.get("input[name='username']").should("be.visible").type("Admin")
        cy.wait(1500)
        cy.get("input[name='password']").should("be.visible").type("admin123")
        cy.get(".oxd-button").click({force:true})
        cy.get(".oxd-topbar-header-breadcrumb > .oxd-text").should("be.visible").click(50,5)

    })
})//Cierre de describe