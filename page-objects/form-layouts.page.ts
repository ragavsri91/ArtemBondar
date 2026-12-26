import { Page } from '@playwright/test'
import { step } from '../helpers/testStepDecorator'
import { HelperBase } from './helperBase.page'



export class FormLayoutsPage extends HelperBase {


    constructor(page: Page) {

        super(page)
    }
    async submitUsingTheGridForm(email: string, password: string, optionText: string) {

        const usingTheGridForm = this.page.locator('nb-card', { hasText: 'Using the Grid' })
        await usingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await usingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password)
        await usingTheGridForm.getByLabel(optionText).check({ force: true })
        await usingTheGridForm.getByRole('button', { name: 'Sign in' }).click()

    }
    /**
     * 
     * @param fullname 
     * @param email 
     * @param rememberMeCheckbox 
     */
    async submitInlineForm(fullname: string, email: string, rememberMeCheckbox: boolean) {
        const inlineForm = this.page.locator('nb-card', { hasText: 'Inline form' })
        await inlineForm.getByRole('textbox', { name: 'Jane Doe' }).fill(fullname)
        await inlineForm.getByRole('textbox', { name: 'Email' }).fill(email)
        await inlineForm.getByRole('checkbox').check({ force: true })



    }
}
