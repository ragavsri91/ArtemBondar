import { test } from '../fixture'
import { faker } from '@faker-js/faker'



test('Navigate to form Layouts page', async ({ pom }) => {


    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.smartTablePage()
})

test('parameterized POM', async ({ pom }) => {


    const randomFullName = faker.person.fullName()
    const randomEmailid = faker.internet.email({ provider: 'ragav.com' })

    await pom.navigateTo.formLayoutsPage()
    await pom.formLayoutsPage.submitUsingTheGridForm(randomEmailid, 'Welcome', "Option 1")
    await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmailid, false)
})
