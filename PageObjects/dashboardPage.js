class dashpoardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.cartButton = page.locator("[routerlink*='cart']");
        this.cartList = page.locator('.cart ul');
        this.itemTitle = page.locator('h3:has-text("ZARA COAT 3")');


    }


    async selectProduct(productTitle){ {

       let count = await this.products.count();

         for(let i=0; i<count; i++){

        if( await this.products.nth(i).locator("b").textContent() === productTitle){

            let title = await this.page.locator('.card-body b').nth(i).textContent();
            console.log(title + " is added to cart");

            await this.products.nth(i).locator('text= Add To Cart').click();
            

        }
    }

    await this.cartButton.click();
    await this.cartList.waitFor();
    const bool = await this.itemTitle.isVisible();
    return bool;
    //expect.soft(bool).toBeTruthy();

}

}}
module.exports = {dashpoardPage};