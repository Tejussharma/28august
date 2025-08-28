import { expect, test } from '../Fixtures/Fixture';
import {promises as fs} from 'fs';
import {Login} from '../POM/Login'
import { chromium } from '@playwright/test';

test.beforeEach('Global Login',async({page})=>{
await page.goto('https://automationexercise.com/');
})


test('Logging in @1',{annotation:{type:'TC', description:'TC2',}},async({page,loginpage})=>{
await page.getByRole('link',{name:' Signup / Login'}).click();
loginpage.doLogin("tejus1@gmail.com","tejus");

})

// test('Register User with existing Email @2',{annotation:{type:'TC', description:'TC5',}},async({page,loginpage})=>{
// await page.getByRole('link',{name:' Signup / Login'}).click();
// loginpage.doLogin("tejus1@gmail.com","tejus");
// const ErrorText = await page.locator("//input[@data-qa='signup-email']/following-sibling::p").textContent();
// console.log(ErrorText);
// await expect(ErrorText).toBe('Email Address already exist!');

// })

// test('Contact Us @3',{annotation:{type:'TC', description:'TC6',}},async({page,loginpage})=>{
// await page.getByText('Contact us').click();
// await page.locator("//input[@data-qa='name']").fill("Tejus");
// await page.locator("//input[@data-qa='email']").fill("Tejus@gmail.com");
// await page.locator("//input[@data-qa='subject']").fill("This is a subject");
// await page.locator("textarea#message").fill("This is a message");
// await page.getByRole('button', { name: 'Choose File' }).setInputFiles("C:\\Users\\tejsharma\\Downloads\\ADM_inbound_2024122104342009.TXT");
// page.on('dialog',dialog=>dialog.accept());
// await page.locator("//input[@name='submit']").click();
// const success_message = await page.locator(".status").textContent();
// await expect(success_message).toBe('Success! Your details have been submitted successfully.');
// })

// test('All Products Page @4',{annotation:{type:'TC', description:'TC8',}},async({page})=>{
// await page.locator("//a[contains(text(),'Products')]").click();
// const targetElement = await page.locator("//div[@class='features_items']/child::h2");
// await expect(targetElement).toContainText('All Products');
// await page.locator("(//a[text()='View Product'])[1]").click();
// const ProductName = await page.locator("//div[@class='product-information']//h2").textContent();
// await expect(ProductName).toBe("Blue Top");
// const ProductCategory = await page.locator("//div[@class='product-information']//p[1]").textContent();
// await expect(ProductCategory).toBe("Category: Women > Tops");
// const ProductAvailability = await page.locator("//div[@class='product-information']//p[2]").textContent();
// await expect(ProductAvailability).toBe("Availability: In Stock");
// const ProductCondtion= await page.locator("//div[@class='product-information']//p[3]").textContent();
// await expect(ProductCondtion).toBe("Condition: New");
// const ProductBrand= await page.locator("//div[@class='product-information']//p[4]").textContent();
// await expect(ProductBrand).toBe("Brand: Polo");



// })

// test('Search products @5',{annotation:{type:'TC', description:'TC9',}},async({page,loginpage})=>{
// await page.getByRole('link',{name:' Signup / Login'}).click();
// loginpage.doLogin("tejus1@gmail.com","tejus");
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("#search_product").fill("Unicorn patch");
// await page.locator("#submit_search").click();
// const heading = await page.locator("//div[@class='features_items']/h2");
// await expect(heading).toHaveText('Searched Products');
// const actualProductInCart = await page.locator("(//div[@class='single-products']//p)[1]");
// await expect(actualProductInCart).toContainText('Unicorn');


// })


// test('Subscription @6',{annotation:{type:'TC', description:'TC10',}},async({page,loginpage})=>{
// await page.getByRole('link',{name:' Signup / Login'}).click();
// loginpage.doLogin("tejus1@gmail.com","tejus");
// await page.locator("#susbscribe_email").fill("tejus@gmail.com");
// const heading = await page.locator(".alert-success");
// await expect(heading).toContainText('You have been successfully subscribed!');
// })

// test('add products @7',{annotation:{type:'TC', description:'TC12',}},async({page,loginpage})=>{
// await page.getByRole('link',{name:' Signup / Login'}).click();
// loginpage.doLogin("tejus1@gmail.com","tejus");
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//div[@class='single-products'])[1]").click({position:{x:124,y:320}});
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.locator("(//div[@class='single-products'])[2]").click({position:{x:124,y:320}});
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// //await page.getByRole('link',{name:'Cart'}).click();
// const AddTheseToCart = ["Blue Top","Men Tshirt"];
// const productsInCart = await page.locator("//td[@class='cart_description']/h4").allTextContents();
// for(let i =0;i<productsInCart.length;i++){
// await expect(AddTheseToCart[i]).toContain(productsInCart[i]);
// }
// })

// test('check quantity @8',{annotation:{type:'TC', description:'TC13',}},async({page,loginpage})=>{
// await page.getByRole('link',{name:' Signup / Login'}).click();
// loginpage.doLogin("tejus1@gmail.com","tejus");
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//a[text()='View Product'])[1]").click();
// const quantity = await page.locator("#quantity");
// await quantity.click();
// await quantity.press('Backspace');
// await quantity.fill("4");
// await page.getByRole('button',{name:'Add to cart'}).click();
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// const expected_quantity = await page.locator("button.disabled").textContent();
// await expect(expected_quantity).toBe("4");
// })

// test('Place Order: Register while Checkout @8',{annotation:{type:'TC', description:'TC14',}},async({page,signuppage})=>{
// // await page.getByRole('link',{name:' Signup / Login'}).click();
// // await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// // await page.locator("//input[@data-qa='login-password']").fill('tejus');
// // await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//a[text()='View Product'])[1]").click();
// await page.getByRole('button',{name:'Add to cart'}).click();
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// await page.dispatchEvent("//a[contains(text(),'Proceed To Checkout')]",'click');
// await page.locator("//div[@class='modal-body']//u").click();
// signuppage.doSignup('tejus4@gmail.com','tejus');
// await page.locator("#id_gender1").click();
// await page.locator("#password").fill("tejus");
// const DOB_Day = await page.locator("#days");
// DOB_Day.selectOption("23");
// const DOB_Month = await page.locator("#months");
// DOB_Day.selectOption("11");
// const DOB_Year = await page.locator("#years");
// DOB_Day.selectOption("2000");
// await page.locator("#first_name").fill("Tejus");
// await page.locator("#last_name").fill("Sharma");
// await page.locator("#address1").fill("717/21");
// await page.locator("#state").fill("up");
// await page.locator("#city").fill("BSR");
// await page.locator("#zipcode").fill("203011");
// await page.locator("#mobile_number").fill("8859885959");
// await page.getByRole('button',{name:'Create Account'}).click();

// })

// test('Place Order: Register before Checkout @9',{annotation:{type:'TC', description:'TC15',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//a[text()='View Product'])[1]").click();
// await page.getByRole('button',{name:'Add to cart'}).click();
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// await page.dispatchEvent("//a[contains(text(),'Proceed To Checkout')]",'click');
// //await page.getByRole('link',{name:'Proceed To Checkout'}).click();
// await page.locator("//textarea[@name='message']").fill("Very nice product!!");
// await page.getByRole('link',{name:'Place Order'}).click();
// await page.locator("//input[@name='name_on_card']").fill("Tejus");
// await page.locator("//input[@name='card_number']").fill("12341234");
// await page.locator("//input[@name='cvc']").fill("123");
// await page.locator("//input[@name='expiry_month']").fill("Jan");
// await page.locator("//input[@name='expiry_year']").fill("2031");
// await page.getByRole('button',{name:'Pay and Confirm Order'}).click();
// const success_msg = await page.locator("//h2[@data-qa='order-placed']/following-sibling::p").textContent();
// await expect(success_msg).toContain("Congratulations!");

// })

// test('Remove Products From Cart @10',{annotation:{type:'TC', description:'TC17',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//a[text()='View Product'])[1]").click();
// await page.getByRole('button',{name:'Add to cart'}).click();
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// await page.locator("//a[@class='cart_quantity_delete']").click();
// const message = await page.locator("//p[@class='text-center']/b");
// await expect(message).toContainText('empty');

// })

// test('View Category Products @11',{annotation:{type:'TC', description:'TC18',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// await page.getByRole('link',{name:'Women'}).click();
// await page.getByRole('link',{name:'Dress'}).click();
// const expected_text = await page.locator("//div[@class='features_items']/h2").textContent();
// await expect(expected_text).toBe('Women - Dress Products');
// await page.getByRole('link',{name:'Men'}).last().click();
// await page.getByRole('link',{name:'Tshirts'}).click();
// const expected_text2 = await page.locator("//div[@class='features_items']/h2").textContent();
// await expect(expected_text2).toBe('Men - Tshirts Products');



// })

// test(' Download Invoice after purchase order @12',{annotation:{type:'TC', description:'TC24',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// await page.locator("(//a[text()='View Product'])[1]").click();
// await page.getByRole('button',{name:'Add to cart'}).click();
// await page.getByRole('button',{name:'Continue Shopping'}).click();
// //something new
// await page.dispatchEvent("//a[contains(text(),'Cart')]",'click');
// await page.dispatchEvent("//a[contains(text(),'Proceed To Checkout')]",'click');
// await page.locator("//textarea[@name='message']").fill("Very nice product!!");
// await page.getByRole('link',{name:'Place Order'}).click();
// await page.locator("//input[@name='name_on_card']").fill("Tejus");
// await page.locator("//input[@name='card_number']").fill("12341234");
// await page.locator("//input[@name='cvc']").fill("123");
// await page.locator("//input[@name='expiry_month']").fill("Jan");
// await page.locator("//input[@name='expiry_year']").fill("2031");
// await page.getByRole('button',{name:'Pay and Confirm Order'}).click();
// const success_msg = await page.locator("//h2[@data-qa='order-placed']/following-sibling::p").textContent();
// await expect(success_msg).toContain("Congratulations!");
// await page.getByRole('link',{name:'Download Invoice'}).click();
// //something new
// const [d] = await Promise.all([page.waitForEvent('download'),page.click('a.check_out')]);
// const filePath = "C:\\Users\\tejsharma\\Downloads\\tejus.txt";
// await d.saveAs(filePath);
// const content = await fs.readFile(filePath,'utf-8');
// console.log(content);
// await page.getByRole('link',{name:'Continue'}).click();



// })

// test('scroll @13',{annotation:{type:'TC', description:'TC25',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// //something new
// await page.mouse.wheel(300,400);

// })

// test('scroll @14',{annotation:{type:'TC', description:'TC26',}},async({page})=>{

// await page.getByRole('link',{name:' Signup / Login'}).click();
// await page.locator("//input[@data-qa='login-email']").fill('tejus1@gmail.com');
// await page.locator("//input[@data-qa='login-password']").fill('tejus');
// await page.locator("//button[@data-qa='login-button']").click();
// await page.getByRole('link',{name:'Products'}).click();
// const Subscription_field = await page.locator("//div[@class='single-widget']/h2");
// //something new
// await Subscription_field.scrollIntoViewIfNeeded();
// await page.locator("//a[@id='scrollUp']").click();

// })


