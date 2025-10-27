describe('Purchase Flow E2E Test', () => {
  it('should complete the full purchase flow', () => {
    // Visit the login page - Visitar la página de login
    cy.visit('/');

    // Login - Iniciar sesión
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Add two products to cart - Agregar dos productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // View cart - Ver el carrito
    cy.get('.shopping_cart_link').click();

    // Proceed to checkout - Proceder al checkout
    cy.get('[data-test="checkout"]').click();

    // Fill checkout form - Llenar el formulario de checkout
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();

    // Finish purchase - Finalizar la compra
    cy.get('[data-test="finish"]').click();

    // Wait for page to load - Esperar a que cargue la página
    cy.wait(2000);

    // Verify we are on the complete page - Verificar que estamos en la página completa
    cy.url().should('include', '/checkout-complete.html');

    // Verify confirmation - Verificar confirmación
    cy.get('.complete-header').should('have.text', 'THANK YOU FOR YOUR ORDER');
  });
});