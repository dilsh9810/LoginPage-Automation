//Page Object Model For Login Page

class LoginPage {
    //UI Elements Locators Identification
    getUsername() { return cy.get('input[name="username"]'); }
    getPassword() { return cy.get('input[name="password"]'); }
    getSubmitButton() { return cy.get('button[type="submit"]'); }
    getErrorMessage() { return cy.get('.oxd-text.oxd-text--p.oxd-alert-content-text'); }
    getForgetPasswordLink() { return cy.get('.oxd-text.oxd-text--p.orangehrm-login-forgot-header'); }

    //Actions - Access to Website Portal and Login Methods

    visitLoginPage() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    login(username, password) {
        this.getUsername().clear().type(username);
        this.getPassword().clear().type(password);
        this.getSubmitButton().click();
    }
}

//Export into separate file
export default LoginPage;
    


