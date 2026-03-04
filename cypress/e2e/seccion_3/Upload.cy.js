//Para que funcionen los comandos
/// <reference types="Cypress" /> 

import 'cypress-file-upload'

describe ("Upload Imagenes", () =>{

    it("Cargando imagenes", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title('eq','DEMOQA')
        cy.wait(1500)

        const ruta = "imagen1.jpg"
        cy.get("[type='file']").attachFile(ruta)
        cy.wait(1500)
    })

})//Cierre de describe