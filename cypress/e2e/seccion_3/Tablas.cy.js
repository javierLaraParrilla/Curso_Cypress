//Para que funcionen los comandos
/// <reference types="Cypress" /> 

describe ("Elementos de una tabla", () =>{

    it("Mostrar campos de la tabla", () =>{
        cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php")
        cy.title('eq','Selenium Practice - Web Tables')

        const datos=[]
        //Como la estructura de la tabla en este caso es table-tbody-tr-td. Siendo tr la fila y td cada columna de esa fila
        //Entonces con cy.get("table body tr td"), lo que se indica es: Dame todos los <td> que estén dentro de un 
        // <tr>, que esté dentro de un <tbody>, que esté dentro de un <table>
        cy.get("table tbody tr td").each(($el,index,$list)=>{
            datos[index]=$el.text()
        }).then(() =>{
            for(let i=0;i<datos.length;i++){
                cy.log(datos[i])
            }
        })
    })

    it.only("Obtener edad", () =>{
        cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php")
        cy.title('eq','Selenium Practice - Web Tables')

        let nombre = cy.get(":nth-child(1) > [scope='row']")
        nombre.each(($el,index,$list) => {
            cy.log("El valor es: "+$el.text())
            nombre.next().next().then((edad) => {
                cy.log("La edad es de: "+edad.text())
            })
        })
    })

   

})//Cierre de describe