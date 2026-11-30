describe('Pattern Page', () => {
    beforeEach(() => {
        cy.login();
        cy.visit('/dashboard')
    })

     it('should search location is work properly', () => {
        cy.wait(1000);
        cy.get('#sidebar-pattern-link').should('be.visible').click();
        cy.get('#pattern-city-search').should('be.visible').type("Bandung");
        cy.get('#pattern-city-option-kota-bandung').should('be.visible').click();
        cy.contains("SIDOARJO").should('be.visible').click();
        cy.get('#pattern-calculate-toll-button').should('be.visible').click();
    })

    it('should calculate toll fees is work properly', () => {
        cy.wait(1000);
        cy.get('#sidebar-pattern-link').should('be.visible').click();
        cy.get('#pattern-city-search').should('be.visible').type("Bandung");
        cy.get('#pattern-city-option-kota-bandung').should('be.visible').click();
        cy.contains("SIDOARJO").should('be.visible').click();
        cy.get('#pattern-calculate-toll-button').should('be.visible').click();
    })
})