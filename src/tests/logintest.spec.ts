import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("newmanjoseph866.80f1adc14efa@agentforce.com");
    await loginPage.fillPassword("Newman866$.");
    const homepage = await loginPage.clickSubmitButton();
    // You can now perform assertions or further actions on the homepage object
    // For example, you might want to check if a specific element is visible on the homepage
    // await expect(homepage.someElement).toBeVisible();
});
