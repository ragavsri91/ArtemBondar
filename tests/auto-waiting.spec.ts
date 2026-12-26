import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('http://playground.bondaracademy.com/')
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()
})

test('auto waiting', async({page})=>{
 const dialogWithDelayForm  = page.locator('nb-card', {hasText:"Open Dialog With Delay"})
 await dialogWithDelayForm.getByRole('button', {name:'Open with delay 3 seconds'}).click()

 const dialogContainer  = page.locator('nb-card',{hasText: ('OK')})
 await dialogContainer.click()

 const dialogHeader = dialogContainer.locator('nb-card-header').textContent()
 expect (dialogHeader).toContain("Friendly reminder")


})

test('timeouts', async({page})=>{
 const dialogWithDelayForm  = page.locator('nb-card', {hasText:"Open Dialog With Delay"})
 await dialogWithDelayForm.getByRole('button', {name:'Open with delay 3 seconds'}).click()

 const dialogContainer  = page.locator('nb-card',{hasText: ('OK')})
 await dialogContainer.click()
})