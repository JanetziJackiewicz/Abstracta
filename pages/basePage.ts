import { Page, expect } from "@playwright/test";

export class BasePage {

    protected readonly page: Page

    constructor(page:Page){
        this.page = page
    }
    async loadweb(url: string){
        await this.page.goto(url);
    }
    async ClickOn(selector:string){
        await this.page.click(selector)
    }
    async fillField(selector:string, values:string){
        await this.page.locator(selector).fill(values)
    }
    async expectVisible(selector:string){
        await expect(this.page.locator(selector)).toBeVisible();
    }
    }   