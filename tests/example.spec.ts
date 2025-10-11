import { test, expect } from "@playwright/test";
import { BasePage } from "../pages/basePage";
import { StorePage } from "../pages/yourStorePage";

test.describe("Suite de tests",() => {
  let base: BasePage;
  let store: StorePage;

  test.beforeEach("Abrir Pagina",async ({page})=>{
    base = new BasePage(page);
    store = new StorePage (page);
    await base.loadweb("https://opencart.abstracta.us/");

  })
  test("Test input IphoneJJ", async ({page}) => {
    await store.searchStore();
    await store.confirmationStore();
  })
  test("Test click to MacBook", async ({page}) => {
    await store.searchProduct();
   })  
});
