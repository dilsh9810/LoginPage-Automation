import LoginPage from '../pageObjects/LoginPage';

describe('OrangeHRM Login Page Test Demo', () => {
    const loginPage = new LoginPage();

    beforeEach(() => {
        loginPage.visitLoginPage();
    });

// Scenario 1: Positive Test Scenario - Valid Login
it('should login with valid login credentials', () => {
    loginPage.login('Admin', 'admin123');

});

    it('should show an error message when login fails', () => {
        loginPage.login('admin', '233');
        loginPage.getErrorMessage().should('contain', 'Invalid credentials');
    });
});
