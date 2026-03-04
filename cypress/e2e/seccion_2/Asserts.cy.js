//Para que funcionen los comandos
/// <reference types="Cypress" /> 
require('cypress-xpath');
require('cypress-plugin-tab')

describe ("", () =>{

    it("Assert find, eq", () =>{
        cy.visit("http://www.automationpractice.pl/index.php")
        cy.title('eq','My Shop')

        cy.get(".sf-menu > :nth-child(1) > [href='http://www.automationpractice.pl/index.php?id_category=3&controller=category']").should("be.visible").click()
        //cy.get(":nth-child(1) > .product-container > .left-block > .product-image-container > .product_img_link > .replace-2x").should("be.visible").click()
        cy.get(".product-container").find(".product-image-container").eq(2).click()
    })

    it("Assert find, eq, validando que el vestido es nuevo", () =>{
        cy.visit("http://www.automationpractice.pl/index.php")
        cy.title('eq','My Shop')

        cy.get(".sf-menu > :nth-child(1) > [href='http://www.automationpractice.pl/index.php?id_category=3&controller=category']").should("be.visible").click()
        cy.get(".product-container").find(".product-image-container").eq(2).click()
        cy.get("#product_condition .editable").then((e) =>{
            cy.log(e.text())
            let estado = e.text()
            if(estado=="New product"){
                cy.log("El vestido es nuevo")
            }
        })

        cy.get("#our_price_display").then((e) =>{
            let precio = e.text()
            precio = precio.slice(1,5) //Para no tener en cuenta el simbolo $
            if(precio>30){
                cy.log("El vestido sale de nuestro presupuesto")
                cy.xpath("//*[@id='columns']/div[1]/span[2]/span[1]/a").click()
            }else{
                cy.log("El vestido esta en nuestro presupuesto, siga con la compra")
            }
        })
    })

    it("Assert contain", ()  =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get("#userName").should("be.visible").type("Javier").tab().type("javier@gmail.com")
        cy.get("#submit").should("be.visible").click()

        //Para verificar que se está mostrando la información correcta
        cy.get("#name").should("have.text","Name:Javier")
        cy.get("#name").should("contain.text","Javier")
                            //Valida el valor de lo que se escribe en el campo
        
    })

    it("Assert have.value", () =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get("#userName").should("be.visible").type("Javier")

        cy.get("#userName").should("have.value","Javier").then(() =>{
            cy.get("#userEmail").should("be.visible").type("javier@gmail.com")
            cy.get("#submit").should("be.visible").click()
        })
    })

    it("Assert have.class", () =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get("#userName").should("be.visible").type("Javier")
        cy.get("#userName").should("be.visible").should("have.class","mr-sm-2").then(() =>{
            cy.get("#userEmail").should("be.visible").type("javier@gmail.com")
            cy.get("#submit").should("be.visible").click()
        })
    })

    it("Assert have.class y la función and", () =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get("#userName").should("be.visible").type("Javier")
        //Lo mismo que en la función de arriba, pero usando .and
        cy.get("#userName").should("be.visible").and("have.class","mr-sm-2").then(() =>{
            cy.get("#userEmail").should("be.visible").type("javier@gmail.com")
            cy.get("#submit").should("be.visible").click()
        })
    })

    //Tiene algunos errores
    it("Eliminar ventana (por ejemplo para las cookies)", () =>{
        cy.visit("https://www.marca.com/")
        cy.title('eq','MARCA - Diario online líder en información deportiva')

        cy.wait(1500)
        //Eliminar ventana
        cy.get(".:nth-child(1) > .box__btn").click({forze:true})
        cy.contains("[type='button']","Acepto y continúo gratis").should("be.visible").click({force:true})
        //cy.wait(1500)
        //cy.contains("[type='button']", "Voy a tener suerte").should("be.visible").click({forze:true})
    })

    it.only("Reto asserts", () =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title('eq','DEMOQA')

        cy.get("#userName").should("be.visible").type("Javier")
        cy.get("#userName").should("be.visible").and("have.class","mr-sm-2").then(() =>{
            cy.get("#userEmail").should("be.visible").type("javier@gmail.com")
            cy.get("#submit").should("be.visible").click()
        })

        cy.get("#name").should("be.visible").then((e) =>{
            let valor = e.text()
            let valor1 = valor.slice(5)
            cy.log(valor1)
        })
    })

})//Cierre de describe