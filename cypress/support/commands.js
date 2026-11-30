Cypress.Commands.add('login', () => {
  cy.session(
    'mapidqa-session-v2',
    () => {
      cy.visit('/')

      cy.get('#login-password-input')
        .should('be.visible')
        .type("mapidqa")

      cy.contains('Sign in to dashboard')
        .should('be.visible')
        .click()

      cy.url().should('include', '/dashboard')
    },
    {
      validate() {
        cy.visit('/dashboard')
        cy.url().should('include', '/dashboard')
      },

      cacheAcrossSpecs: true,
    }
  )
})