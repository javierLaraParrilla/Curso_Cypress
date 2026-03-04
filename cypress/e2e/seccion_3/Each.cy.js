//Para que funcionen los comandos
/// <reference types="Cypress" /> 

require('cypress-xpath');

describe ("Funciones Each", () =>{

    it("Each uno", () =>{
        cy.visit("http://www.automationpractice.pl/index.php")
        cy.title('eq','My Shop')

        cy.get(".sf-menu > :nth-child(1) > [href='http://www.automationpractice.pl/index.php?id_category=3&controller=category']").click()
        cy.get(".product-name").each(($el,index,$list) =>{
            cy.log($el.text())
        })
    })

    it("Each dos", () =>{
        cy.visit("http://www.automationpractice.pl/index.php")
        cy.title('eq','My Shop')

        cy.get(".sf-menu > :nth-child(1) > [href='http://www.automationpractice.pl/index.php?id_category=3&controller=category']").click()
        cy.get(".product-name").each(($el,index,$list) =>{
            
            let vestido = $el.text() //Con $el se obtiene el HTML, entonces al hacer .text() se obtiene el texto que hay en ese HTML

            if(vestido.includes("Blouse")){
                cy.wrap($el).click() //Se obtiene el HTML proporcionado por $el y hacer click
            }
        })
    })

    it.only("Each tres", () =>{
        cy.visit("http://www.automationpractice.pl/index.php")
        cy.title('eq','My Shop')

        cy.get(".sf-menu > :nth-child(1) > [href='http://www.automationpractice.pl/index.php?id_category=3&controller=category']").click()

        cy.contains("Faded Short Sleeve T-shirts").should("be.visible").click()
        cy.wait(1500)
        cy.get("[name='group_1']").select("M")
        cy.wait(1500)
        cy.get("#color_14").click()
        
    })

    
    

})//Cierre de describe