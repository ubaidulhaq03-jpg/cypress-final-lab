describe('Task 2 - Assertions, Alias and Custom Commands', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Visible Assertion', () => {
    cy.get('[data-test="login-button"]').should('be.visible')
  })

  it('Text Assertion', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs')
  })

  it('Attribute Assertion', () => {
    cy.get('[data-test="username"]')
      .should('have.attr', 'placeholder', 'Username')
  })

  it('Negative Assertion', () => {
    cy.get('.inventory_list').should('not.exist')
  })

  it('Alias Practice', () => {
    cy.get('[data-test="login-button"]').as('loginBtn')
    cy.get('@loginBtn').should('be.visible')
  })

  it('Custom Command Login', () => {
    cy.login()
    cy.url().should('include', '/inventory.html')
  })

})