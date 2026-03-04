/// <reference types='Cypress' />

import ProyectoUno_Po from '../../support/pageObjects/proyectoUno_PO/proyectoUno_PO.cy';
import 'cypress-file-upload';
require('cypress-xpath');
require('cypress-plugin-tab')
require('@4tw/cypress-drag-drop')

describe('Page objects Models', () =>{
    const master = new ProyectoUno_Po()
    master.visitWeb()
    
    it('Test seccion uno', () =>{
        master.SeccionUno("Javier","javier@gmail.com","123456789")
    })
})