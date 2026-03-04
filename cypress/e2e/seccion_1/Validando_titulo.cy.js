describe ("Sección 1 Validando el título", () =>{

    it("Test Validar el título", () =>{
        cy.visit("https://demoqa.com/text-box")
        cy.title().should('eq','DEMOQA')
        
        cy.log("OK, la función title funcionó bien")
    })
})//Cierre de describe