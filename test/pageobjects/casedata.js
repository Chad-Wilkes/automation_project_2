import { $ } from '@wdio/globals'
import BasePage from './base.js'    

class CaseDataPage extends BasePage {

    get inputAddCase () {
        return $('input[data-testid="case-type-panel-type-input"]');
    }

    get btnAddCase () {
        return $('[data-testid="case-type-panel-add-button"]');
    }


    async addCaseDataType (caseDataType) {
        await this.inputAddCase.setValue(caseDataType);
        await browser.pause(2000);
        await this.btnAddCase.click();
    }
}

export default new CaseDataPage();