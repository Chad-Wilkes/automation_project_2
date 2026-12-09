import { $ } from '@wdio/globals'
import BasePage from './base.js'

class LoginPage extends BasePage {

    get inputUsername () {
        return $('[name="username"]');
    }

    get inputPassword () {
        return $('[name="password"]');
    }

    get btnSubmit () {
        return $('[data-testid="login-submit"]');
    }

    get accountSettingsLink () {
        return $('[data-testid="vert-nav-account-settings"]');
    }

    get dataTypesLink () {
        return $('[data-testid="account-settings-case-data-tab"]');
    }

    get logOutLinkVisible () {
        return $('[data-testid="vert-nav-logout"]');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    open () {
        return super.open();
    }
}

export default new LoginPage();
