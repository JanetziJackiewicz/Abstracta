import { BasePage } from "../pages/basePage";
import { storeLocators } from "./locators/storelocator";
import { Page, Locator} from "@playwright/test"

export class StorePage extends BasePage{
    
    private readonly inputSearch:Locator;
    private readonly buttonSearch:Locator;
    private readonly finalMessage:Locator;
    private readonly product:Locator

    constructor(page:Page){
        super(page);
        this.inputSearch = page.locator(storeLocators.inputSearch);
        this.buttonSearch = page.locator(storeLocators.buttonSearch);
        this.finalMessage = page.locator(storeLocators.finalMessage)
        this.product = page.locator(storeLocators.product)
    }   
    
    async searchStore(){
        await this.fillField(storeLocators.inputSearch,"Iphone")
        await this.ClickOn(storeLocators.buttonSearch)
    }

    async searchProduct(){
           await this.ClickOn(storeLocators.product)
    }
    async confirmationStore(){
        await this.expectVisible(storeLocators.finalMessage)
    }
        
}