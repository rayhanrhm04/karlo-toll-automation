describe('Logout', () => {
    it('should Logout Successfully', () => {
        cy.visit('/');
        cy.get('#login-password-input').type('mapidqa');
        cy.contains("Sign in to dashboard").click();
        cy.url().should('include', '/dashboard');
        cy.get('#sidebar-toggle-button').click();
        cy.get('#sidebar-logout-button').click();
        cy.url().should('include', '/login');
    })
})