import { Page} from '@playwright/test';
import Homepage from './Homepage';

export default class LoginPage {
  private readonly usernameInputselector: "#username" = "#username";
  private readonly passwordInputselector: "#password" = "#password";
  private readonly submitButtonselector: "#Login" = "#Login";

  constructor(private page: Page) {
    } 
  async navigateToLoginPage() {
    await this.page.goto("/");
  }  
  async fillUsername(username: string) {
    await this.page.locator(this.usernameInputselector).fill(username);
  }
  async fillPassword(password: string) {
    await this.page.locator(this.passwordInputselector).fill(password);
  }
  async clickSubmitButton() {
    await this.page
    .locator(this.submitButtonselector)
    .click()
    .catch((error) => {
      console.error("Error clicking the login button:", error);
      throw error; // Rethrow the error if needed for further handling 
    });
    const homepage = new Homepage(this.page);
    return homepage;
  }
}
