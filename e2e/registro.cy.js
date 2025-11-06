const USER_DATA = {
  nombre: 'Juan',
  apellido: 'Pérez',
  telefono: '3511234567',
  localidad: 'Córdoba',
  diaNacimiento: '15',
  mesNacimiento: '08',
  anioNacimiento: '1995',
  password: 'P@ssw0rd123'
}

const EMAIL_DUPLICADO = 'usuario.existente@test.com'
const DNI_DUPLICADO = '60000000'

describe('Formulario de Registro - Aserciones y Comandos', () => {
  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/auth/registerUser')
  })

  it('✅ 1 y 4 - Completa todos los campos y verifica redirección exitosa', () => {
    const userUnico = {
      ...USER_DATA,
      dni: `${Date.now()}`.substring(0, 8),
      email: `test-${Date.now()}@ejemplo.com`
    }

    cy.llenarFormularioRegistro(userUnico)
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)

    cy.url().should('eq', 'https://ticketazo.com.ar/auth/login')
  })

  it('⚠️ 2 - Muestra error al intentar registrar con email duplicado', () => {
    const userEmailDuplicado = { ...USER_DATA, dni: '12345678', email: EMAIL_DUPLICADO }

    cy.llenarFormularioRegistro(userEmailDuplicado)
    cy.get('[data-cy="btn-registrarse"]').click()

    cy.get('[data-cy="input-email"]')
      .parent()
      .should('contain.text', 'ya se encuentra registrado')
  })

  it('⚠️ 3 - Muestra error al intentar registrar con DNI duplicado', () => {
    const userDniDuplicado = { ...USER_DATA, dni: DNI_DUPLICADO, email: `dni-${Date.now()}@test.com` }

    cy.llenarFormularioRegistro(userDniDuplicado)
    cy.get('[data-cy="btn-registrarse"]').click()

    cy.get('[data-cy="input-dni"]')
      .parent()
      .should('contain.text', 'ya se encuentra registrado')
  })

  it('❌ 5 - Muestra errores si la contraseña no cumple requisitos', () => {
    cy.ingresarDatosPersonales('María', 'López', '3511111111', '12345679')
    cy.seleccionarProvinciaYLocalidad('Córdoba')
    cy.ingresarFechaNacimiento('01', '01', '2000')
    cy.ingresarEmail(`pass-${Date.now()}@test.com`)

    // Contraseña corta
    cy.get('[data-cy="input-password"]').clear().type('abc')
    cy.get('[data-cy="input-password"]').parent().should('contain.text', 'mínimo')

    // Contraseña no coincide
    cy.get('[data-cy="input-password"]').clear().type('P@ssw0rd123')
    cy.get('[data-cy="input-repetir-password"]').clear().type('NoCoincide')

    cy.get('[data-cy="input-repetir-password"]')
      .parent()
      .should('contain.text', 'no coinciden')
  })
})
