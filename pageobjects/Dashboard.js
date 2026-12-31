class   Dashboard{

    constructor(page){
    this.page = page;
    this.products =  page.locator(".card-body");
    this. productTitles = page.locator(".card-body b") 
    this.cartButton = page.locator('[routerlink*="/dashboard/cart"]');    
    }

   async searchProductAddToCart(productName) {

        const titles = await this.productTitles.allTextContents();
        console.log(titles);

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {

            const title = await this.products.nth(i).locator("b").textContent();

            if (title.trim() === productName) {

                await this.products.nth(i).getByRole('button', { name: 'Add To Cart' }).click();

                break;
            }
        }
    }

    async navigateTocart() {
        await this.cartButton.click();
    }
}

module.exports = { Dashboard };