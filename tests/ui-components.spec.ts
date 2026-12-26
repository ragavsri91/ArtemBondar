import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')

})

test.describe('form layouts page', () => {
    test.beforeEach(async ({ page }) => {

        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('Input fields', async ({ page }) => {
        const usingTheGridEmailInput = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email' })
        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com')

        //extracting Value
        const inputValue = await usingTheGridEmailInput.inputValue()
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')

    })

    test('radio buttons', async ({ page }) => {
        const usingTheGridEmailInput = page.locator('nb-card', { hasText: 'Using the Grid' })

        await usingTheGridEmailInput.getByLabel('Option 1').check({ force: true })
        await usingTheGridEmailInput.getByRole('radio', { name: 'Option 2' }).check({ force: true })
        const radioStatus = await usingTheGridEmailInput.getByRole('radio', { name: 'Option 2' }).isChecked()


        await expect(radioStatus).toBeTruthy() //not so correct way to validate
        await expect(usingTheGridEmailInput.getByRole('radio', { name: 'Option 2' })).toBeChecked() // correct way is to use locator assertion 
    })

})

test('check Box', async ({ page }) => {

    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    await page.getByRole('checkbox', { name: 'Hide on click' }).uncheck({ force: true })

    const allBoxes = page.getByRole('checkbox')

    for (const box of await allBoxes.all()) {
        await box.uncheck({ force: true })
        await expect(box).not.toBeChecked()

    }

})

test('lists and dropdowns', async ({ page }) => {

    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()

    //standard dropdown
    await page.locator('.form-group', { hasText: 'Toast type' }).getByRole('combobox').selectOption('info')
    await page.getByRole('combobox').selectOption('warning')
    await expect(page.getByRole('combobox')).toHaveValue('warning')

    //custom Dropdown
    await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select').click()
    await page.getByRole('list').getByText('top-left').click()

    //looping through the list of dropdown 
    const positionDropDownField = page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')
    await positionDropDownField.click()
    const allValuesofList = await page.locator('nb-option').allTextContents()

    for (const valueOfList of allValuesofList) {
        await page.locator('nb-option', { hasText: valueOfList }).click()
        await expect(positionDropDownField).toHaveText(valueOfList)
        await positionDropDownField.click()
    }
})

test('tool tip', async ({ page }) => {

    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()
    await page.getByRole('button', { name: "Show Tooltip" }).first().hover()
    await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
})

test('dialog box', async ({ page }) => {

    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {

        dialog.accept()

    })
    await page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
    await expect(page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash')).not.toBeVisible()
})
test('web Tables', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })
    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('35')
    await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('35')

    //get Row by a specific column value 
    const tableRowByID = page.getByRole('row').filter({ has: page.getByRole('cell').nth(1).getByText('10') })
    await tableRowByID.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('tbody').locator('.nb-checkmark').click()
    await expect(tableRowByID.locator('td').nth(5)).toHaveText('test@test.com')

    //loop through table rows
    const ages = ['20', '30', '40', '200']

    for (let age of ages) {

        await page.getByPlaceholder('Age').fill(age)

        if (age == '200') {
            await expect(page.locator('tbody')).toContainText('No data found')
        } else {
            await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
            const allTableRows = await page.locator('tbody tr').all()
            for (let row of allTableRows) {
                await expect(row.locator('td').last()).toHaveText(age)

            }
        }
    }



})


test('datepicker', async ({ page }) => {
    await page.getByText('Forms').click();
    await page.getByText('Datepicker').click();

    const calendarInputField = page.getByPlaceholder('Form Picker');
    await calendarInputField.click();

    // Calculate target date dynamically (e.g., 7 days from today)
    let date = new Date();
    date.setDate(date.getDate() + 7);
    const expectedDate = date.getDate().toString();
    const expectedMonthShort = date.toLocaleString('En-US', { month: 'short' });
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' });
    const expectedYear = date.getFullYear();
    const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;

    // Navigate calendar header until it matches the target Month and Year
    let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
    const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`;
    while (!calendarMonthAndYear?.includes(expectedMonthAndYear)) {
        await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click();
        calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
    }

    // Click the active month's day cell (excludes .bounding-month days)
    await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, { exact: true }).click();
    await expect(calendarInputField).toHaveValue(dateToAssert);
});

test('sliders', async ({ page }) => {

    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate(element => {
        element.setAttribute('cx', '232.630')
        element.setAttribute('cy', '232.630')

    })
    await tempGauge.click()
    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')

    const box = await tempGauge.boundingBox()
    if (!box) {
        throw new Error('Temperature gauge bounding box is unavailable')
    }
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+100, y+100)
    await page.mouse.move(x+100, y+100)
    await page.mouse.up()
    //

}) 

test ('iFrame', async ({page})=>{

    await page.getByText ('Modal & Overlays').click()
    await page.getByText ('Dialog').click()
    const frameLocator =  page.frameLocator('[data-cy="esc-close-iframe"]')
    await frameLocator.getByRole('button', {name:'Open Dialog with esc close'}).click()
    await page.getByRole('button', {name: 'Dismiss Dialog'}).click()

})

test ('drag & drop', async ({page})=>{

    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()
    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))
    await page.getByText('Get groceries').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()

})
