Cypress.Commands.add('ingresarDatosPersonales', (nombre, apellido, telefono, dni) => {
  cy.get('[data-cy="input-nombres"]').clear().type(nombre)
  cy.get('[data-cy="input-apellido"]').clear().type(apellido)
  cy.get('[data-cy="input-telefono"]').clear().type(telefono)
  cy.get('[data-cy="input-dni"]').clear().type(dni)
})

Cypress.Commands.add('seleccionarProvinciaYLocalidad', (lugar) => {
  cy.get('[data-cy="select-provincia"]').clear().type(lugar)
  cy.get('ul > li > span').contains(lugar).click()
  cy.get('[data-cy="select-localidad"]').clear().type(lugar)
  cy.get('ul > li > span').contains(lugar).click()
})

Cypress.Commands.add('ingresarFechaNacimiento', (dia, mes, anio) => {
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="day"]').clear().type(dia)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="month"]').clear().type(mes)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="year"]').clear().type(anio)
})

Cypress.Commands.add('ingresarEmail', (email) => {
  cy.get('[data-cy="input-email"]').clear().type(email)
  cy.get('[data-cy="input-confirmar-email"]').clear().type(email)
})

Cypress.Commands.add('ingresarPassword', (password) => {
  cy.get('[data-cy="input-password"]').clear().type(password)
  cy.get('[data-cy="input-repetir-password"]').clear().type(password)
})

Cypress.Commands.add('llenarFormularioRegistro', (datos) => {
  cy.ingresarDatosPersonales(datos.nombre, datos.apellido, datos.telefono, datos.dni)
  cy.seleccionarProvinciaYLocalidad(datos.localidad)
  cy.ingresarFechaNacimiento(datos.diaNacimiento, datos.mesNacimiento, datos.anioNacimiento)
  cy.ingresarEmail(datos.email)
  cy.ingresarPassword(datos.password)
})

