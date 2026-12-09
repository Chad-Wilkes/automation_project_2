import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import ExpectPage from '../pageobjects/expect.page.js'
import CaseDataPage from '../pageobjects/casedata.page.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const NAME_MAX = 75
const MAX_A = 'a'.repeat(NAME_MAX)
const MAX_B = 'b'.repeat(NAME_MAX)
const OVER_B = 'b'.repeat(NAME_MAX + 1)

describe('My Login application', () => {
    it('should login with valid credentials and navigate to case data types page', async () => {
        await LoginPage.open()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await browser.pause(3000)
        await browser.refresh()
        await browser.pause(3000)
        await LoginPage.accountSettingsLink.click()
        await browser.pause(3000)
        await LoginPage.dataTypesLink.click()
        await browser.pause(3000)
        await expect(ExpectPage.caseDataTypesExpect).toBeExisting()
        await expect(ExpectPage.caseDataTypesExpect).toHaveText(
            expect.stringContaining('Case Data Types'))
        await browser.pause(3000)
    })

    it('should add check for empty string', async () => {
        await CaseDataPage.addCaseDataType('')
        await browser.pause(2000)
        await expect(CaseDataPage.btnAddCase).toBeDisabled()
        await browser.pause(2000)
    })

    it('should add check for empty space', async () => {
        await CaseDataPage.addCaseDataType(' ')
        await browser.pause(2000)
        await expect(ExpectPage.validationMessage).toHaveText('Cannot be blank')
        await browser.pause(2000)
    })

    it('should add a valid new case data type', async () => {
        await CaseDataPage.addCaseDataType('valid new Case Type')
        await browser.pause(2000)
        await expect(ExpectPage.newValidCaseTypeExpect).toBeExisting()
        await expect(ExpectPage.newValidCaseTypeExpect).toHaveText(
            expect.stringContaining('valid new Case Type'))
        await browser.pause(2000)
    })

    it('should add a valid duplicate case-insensitive case data type', async () => {
        await CaseDataPage.addCaseDataType('Valid New case type')
        await browser.pause(2000)
        await expect(ExpectPage.duplicateCaseInsensitiveExpect).toBeExisting()
        await expect(ExpectPage.duplicateCaseInsensitiveExpect).toHaveText(
            expect.stringContaining('Valid New case type'))
        await browser.pause(2000)
    })

    it('saves a name at exactly 75 characters', async () => {
        await CaseDataPage.addCaseDataType(MAX_A)
        await expect(ExpectPage.savedCaseType(MAX_A)).toBeDisplayed()
    })

    it('saves only the first 75 characters when 76 are entered', async () => {
        await CaseDataPage.inputAddCase.setValue(OVER_B)
        await CaseDataPage.btnAddCase.click()
        await expect(ExpectPage.savedCaseType(MAX_B)).toBeDisplayed()
    })

    it('should reject special characters', async () => {
        await CaseDataPage.inputAddCase.setValue('!@#$%^&*()_+')
        await browser.pause(2000)
        await expect(ExpectPage.validationMessage).toHaveText('Contains invalid characters')
    })
})
