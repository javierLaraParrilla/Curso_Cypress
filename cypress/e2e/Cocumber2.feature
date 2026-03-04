Feature: Demo de Cocumber Dos
    Esto es un demo de como utilizar Cocumber

    #Scenario: Demo de Cocumber Dos
    #    Given Abrir el navegador principal
    #    When Cargando el nombre Pepe
    #    When Cargando el email javier1@gmail.com
    #    When Cargando la Dirección "Demo direccion casa"
    #    When Cargando la Dirección dos "Direccion de casa"
    #    When Haciendo click en el boton Submit
    #    Then Validar el nombre de la Página

    Scenario: Demo de Cocumber caso Dos
        Given Abrir el navegador principal
        When Cargando el nombre <nombre>
        When Cargando el email <correo>
        When Cargando la Dirección <dir1>
        When Cargando la Dirección dos <dir2>
        When Haciendo click en el boton Submit
        Then Validar el nombre de la Página

    Examples:
        | nombre | correo | dir1 | dir2|
        |javier  | javier@gmail.com  | "direccion uno"  | "direccion dos"|: 
        |pepe  | pepe@gmail.com  | "direccion uno"  | "direccion dos"|:
        |manuel  | manuel@gmail.com  | "direccion uno"  | "direccion dos"|: