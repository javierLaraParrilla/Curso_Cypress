//Para que funcionen los comandos
/// <reference types="Cypress" /> 
require('cypress-plugin-tab')

describe ("Ejemplo funcion Tab", () =>{

    it("Type con tab", () =>{
        cy.visit("https://demoqa.com/automation-practice-form")
        cy.title('eq','DEMOQA')
        //Utilizar el plugin "tab" para ir rellenando campos del formulario a traves de ir haciendo tabulador de un campo a otro
        cy.get("#firstName").type("Rodrigo").tab().type("Villanueba").tab().type("javier@gmail.com")
    })

})//Cierre de describe