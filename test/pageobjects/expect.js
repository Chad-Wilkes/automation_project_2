import { $ } from '@wdio/globals'
import BasePage from './base.js'

class ExpectPage extends BasePage {
    get caseDataTypesExpect () {
        return $('span.fui-Subtitle1=Case Data Types');
    }

    get newValidCaseTypeExpect () {
        return $('span[title="valid new Case Type"]');
    }

    get duplicateCaseInsensitiveExpect () {
        return $('span[title="Valid New case type"]');
    }

    get validationMessage () {
    return $('.fui-Field__validationMessage')
}

    savedCaseType (name) {
    return $(`span[title="${name}"]`)
    }

}

export default new ExpectPage();
