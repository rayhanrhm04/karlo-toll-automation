describe('Maps Page', () => {
    beforeEach(() => {
        cy.login();
        cy.visit('/dashboard')
    })

    it('should display the maps page correctly', () => {
        cy.get("#sidebar-toggle-button").should('be.visible').click();
        cy.get("#sidebar-maps-link").should('be.visible').click();
        cy.url().should('include', '/maps');
        // cy.get("maps-gate-marker-67064659dbdb01dae95febd5").should('be.visible').rightclick();
    })

     it('Should routing work properly', () => {
        cy.get("#sidebar-toggle-button").should('be.visible').click();
        cy.get("#sidebar-maps-link").should('be.visible').click();
        cy.url().should('include', '/maps');
        cy.get("#maps-search-input").should('be.visible').type("Airmadidi").click();
        cy.get("#maps-search-toll-result-67064659dbdb01dae95feed4-button").should('be.visible').click();
        cy.wait(1000);
        cy.get("#maps-gate-marker-67064659dbdb01dae95feed4 > span").should('be.visible').rightclick();
        cy.get("#maps-context-set-from-button").should('be.visible').click();
        cy.get("#maps-search-input", {delay:5000}).should('be.visible').clear().type("Pasir Koja").click();
        cy.get("#maps-search-toll-result-67064659dbdb01dae95febd5-button").should('be.visible').click();
        cy.get("#maps-gate-marker-67064659dbdb01dae95febd5 > span").should('be.visible').rightclick();
        cy.wait(1000);
        cy.get("#maps-context-set-to-button").should('be.visible').click({ force: true });
        cy.get("#maps-route-calculate-button").should('be.visible').click();

    })
})