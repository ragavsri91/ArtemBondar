import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('http://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})


test('Locator Syntax Rules', async ({ page }) => {
    //find by Tag - no prefix needed so it assumes its just a tag
    page.locator('input')
    //find by Id
    page.locator('#inputEmail1')
    //find byClass Value 
    page.locator('.shape-rectangle')
    //find by any attribute
    page.locator('[placeholder="Email"]')

    //find by Several selectors 
    page.locator('input [placeholder="Email"] shape-rectangle ')

    //find by XPATH
    page.locator('//*[@id="inputEmail"]')

    // find by partial text match 
    page.locator(':text("using")')

    //find by Using exact Text match
    page.locator(':text-is("Using the Grid")')

})

test('Locating Child Elements', async ({ page }) => {

    await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 2")').click()
})

test('Locating using parent elements', async ({ page }) => {

    await page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('button').click()
    await page.locator('nb-card', { has: page.locator('#inputEmail') }).getByRole('button').click()

})

test('Reusing Locators', async ({ page }) => {

    const basicForm = page.locator('nb-card', { hasText: 'Basic form' })
    await basicForm.getByLabel('Email').fill('test@test.com')
    await basicForm.getByLabel('Password').fill('Playwright')
    await basicForm.locator('nb-checkbox').click()
    await basicForm.getByRole('button').click()

})

test('extracting Values', async ({ page }) => {
    const basicForm = page.locator('nb-card', { hasText: 'Basic form' })
    const submitButtonText = await basicForm.getByRole('button').textContent()
    const allRadioButtonValues = await page.locator('nb-radio').allTextContents()


    console.log(submitButtonText)
    console.log(allRadioButtonValues)

    //extracting in put field value 
    const emailField = basicForm.getByRole('textbox', { name: 'email' })
    await emailField.fill('test@test.com')
    const emailFieldValue = await emailField.inputValue()

    console.log(emailFieldValue)

    //extracting the attribute

    const emailPlaceHolder = await emailField.getAttribute('placeholder')

    console.log(emailPlaceHolder)
})

test ('assertions', async ({page})=>{
        const basicForm = page.locator('nb-card', { hasText: 'Basic form' })


    // generic assertions 
    const value = 7
    expect(value).toEqual(5)

    const submitButtonText = await basicForm.textContent()
    //generic assertions 
     expect(submitButtonText).toEqual('Submit')

})

