describe('Login Page', () => {
    it('should login successfully with valid credentials', () => {
        cy.visit('/');
        cy.get('#login-password-input').type('mapidqa');
        cy.contains("Sign in to dashboard").click();
        cy.url().should('include', '/dashboard');
    });

    it('should display an error message with invalid credentials', () => {
        cy.visit('/');
        cy.get('#login-password-input').type('invaliduser');
        cy.contains("Sign in to dashboard").click();
    })

    it('should have display an error mesage with empty credentials', () => {
        cy.visit('/');
        cy.contains("Sign in to dashboard").click();
    })
});