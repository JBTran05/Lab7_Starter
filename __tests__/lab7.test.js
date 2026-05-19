describe('Basic user flow for Website', () => {
  // First, visit the lab 7 website
  beforeAll(async () => {
    await page.goto('https://cse110-sp25.github.io/CSE110-Shop/');
  });

  // Each it() call is a separate test
  // Here, we check to make sure that all 20 <product-item> elements have loaded
  it('Initial Home Page - Check for 20 product items', async () => {
    console.log('Checking for 20 product items...');

    // Query select all of the <product-item> elements and return the length of that array
    const numProducts = await page.$$eval('product-item', (prodItems) => {
      return prodItems.length;
    });

    // Expect there that array from earlier to be of length 20, meaning 20 <product-item> elements where found
    expect(numProducts).toBe(20);
  });

  // Check to make sure that all 20 <product-item> elements have data in them
  // We use .skip() here because this test has a TODO that has not been completed yet.
  // Make sure to remove the .skip after you finish the TODO. 
  it('Make sure <product-item> elements are populated', async () => {
    console.log('Checking to make sure <product-item> elements are populated...');

    /**
    **** TODO - STEP 1 ****
    * Right now this function is only checking the first <product-item> it found, make it so that
      it checks every <product-item> it found
    * Remove the .skip from this it once you are finished writing this test.
    */
  // Start as true, if any don't have data, swap to false
  let allArePopulated = true;

  // Query select all of the <product-item> elements and grab their data
  const prodItemsData = await page.$$eval('product-item', prodItems => {
    return prodItems.map(item => {
      return data = item.data;
    });
  });

  // Loop through every product item instead of just the first one
  for (let i = 0; i < prodItemsData.length; i++) {
    console.log(`Checking product item ${i + 1}/${prodItemsData.length}`);
    if (prodItemsData[i].title.length == 0) { allArePopulated = false; }
    if (prodItemsData[i].price.length == 0) { allArePopulated = false; }
    if (prodItemsData[i].image.length == 0) { allArePopulated = false; }
  }

  // Expect all product items to have been populated with data
  expect(allArePopulated).toBe(true);
  }, 10000);

  // Check to make sure that when you click "Add to Cart" on the first <product-item> that
  // the button swaps to "Remove from Cart"
  it('Clicking the "Add to Cart" button should change button text', async () => {
    console.log('Checking the "Add to Cart" button...');

    /**
     **** TODO - STEP 2 **** 
     * Query a <product-item> element using puppeteer ( checkout page.$() and page.$$() in the docs )
     * Grab the shadowRoot of that element (it's a property), then query a button from that shadowRoot.
     * Once you have the button, you can click it and check the innerText property of the button.
     * Once you have the innerText property, use innerText.jsonValue() to get the text value of it
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
    // Grab the first element on page
    const firstItem = await page.$('product-item');
    // Get the shadowRoot of that element
    const shadowRoot = await firstItem.getProperty('shadowRoot');
    // Query the button inside the shadowRoot
    const button = await shadowRoot.$('button');
    // Click the button to add the item to cart
    await button.click();
    // Get the innerText property of the button
    const innerText = await button.getProperty('innerText');
    // Convert the property handle to an actual string value
    const buttonText = await innerText.jsonValue();
    // Expect the button text to now say "Remove from Cart"
    expect(buttonText).toBe('Remove from Cart');
  }, 2500);

  // Check to make sure that after clicking "Add to Cart" on every <product-item> that the Cart
  // number in the top right has been correctly updated
  it('Checking number of items in cart on screen', async () => {
    console.log('Checking number of items in cart on screen...');
    
    /**
     **** TODO - STEP 3 **** 
     * Query select all of the <product-item> elements, then for every single product element
       get the shadowRoot and query select the button inside, and click on it.
     * Check to see if the innerText of #cart-count is 20
     * Remember to remove the .skip from this it once you are finished writing this test.
     */

    // Grab all elements on page
    const allItems = await page.$$('product-item');

    // Loop through every product item and click its button
    for (let i = 1; i < allItems.length; i++) {
      // Get shadowRoot of each item
      const shadowRoot = await allItems[i].getProperty('shadowRoot');

      // Query the button inside shadowRoot
      const button = await shadowRoot.$('button');

      // CLick button to add item to cart
      await button.click();
    }

    // GRab the cart count element and get its innerText
    const cartCount = await page.$eval('#cart-count', el => el.innerText);
    expect(cartCount).toBe('20');
  }, 20000);

  // Check to make sure that after you reload the page it remembers all of the items in your cart
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    /**
     **** TODO - STEP 4 **** 
     * Reload the page, then select all of the <product-item> elements, and check every
       element to make sure that all of their buttons say "Remove from Cart".
     * Also check to make sure that #cart-count is still 20
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
  // Reload the page
  await page.reload();

  // Grab all <product-item> elements
  const allItems = await page.$$('product-item');

  // Check that every button says "Remove from Cart"
  let allRemove = true;
  for (let i = 0; i < allItems.length; i++) {
    const shadowRoot = await allItems[i].getProperty('shadowRoot');
    const button = await shadowRoot.$('button');
    const innerText = await button.getProperty('innerText');
    const buttonText = await innerText.jsonValue();
    if (buttonText !== 'Remove from Cart') { allRemove = false; }
  }

  // Expect all buttons to say "Remove from Cart"
  expect(allRemove).toBe(true);

  // Expect cart count to still be 20
  const cartCount = await page.$eval('#cart-count', el => el.innerText);
  expect(cartCount).toBe('20');
  }, 20000);

  // Check to make sure that the cart in localStorage is what you expect
  it('Checking the localStorage to make sure cart is correct', async () => {

    /**
     **** TODO - STEP 5 **** 
     * At this point the item 'cart' in localStorage should be 
       '[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]', check to make sure it is
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
  // Get the cart item from local storage
  const cart = await page.evaluate(() => {
    return localStorage.getItem('cart');
  });

  // Expect the cart to contain all 20 item ids
  expect(cart).toBe('[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]');
  });

  // Checking to make sure that if you remove all of the items from the cart that the cart
  // number in the top right of the screen is 0
  it('Checking number of items in cart on screen after removing from cart', async () => {
    console.log('Checking number of items in cart on screen...');

    /**
     **** TODO - STEP 6 **** 
     * Go through and click "Remove from Cart" on every single <product-item>, just like above.
     * Once you have, check to make sure that #cart-count is now 0
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
  // Grab all <product-item> elements
  const allItems = await page.$$('product-item');

  // Loop through every product item and click its button to remove from cart
  for (let i = 0; i < allItems.length; i++) {
    const shadowRoot = await allItems[i].getProperty('shadowRoot');
    const button = await shadowRoot.$('button');
    await button.click();
  }

  // Expect the cart count to now be 0
  const cartCount = await page.$eval('#cart-count', el => el.innerText);
  expect(cartCount).toBe('0');
  }, 20000);

  // Checking to make sure that it remembers us removing everything from the cart
  // after we refresh the page
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    /**
     **** TODO - STEP 7 **** 
     * Reload the page once more, then go through each <product-item> to make sure that it has remembered nothing
       is in the cart - do this by checking the text on the buttons so that they should say "Add to Cart".
     * Also check to make sure that #cart-count is still 0
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
   // Reload the page
  await page.reload();

  // Grab all <product-item> elements
  const allItems = await page.$$('product-item');

  // Check that every button says "Add to Cart"
  let allAdd = true;
  for (let i = 0; i < allItems.length; i++) {
    const shadowRoot = await allItems[i].getProperty('shadowRoot');
    const button = await shadowRoot.$('button');
    const innerText = await button.getProperty('innerText');
    const buttonText = await innerText.jsonValue();
    if (buttonText !== 'Add to Cart') { allAdd = false; }
  }

  // Expect all buttons to say "Add to Cart"
  expect(allAdd).toBe(true);

  // Expect cart count to still be 0
  const cartCount = await page.$eval('#cart-count', el => el.innerText);
  expect(cartCount).toBe('0');
  }, 20000);

  // Checking to make sure that localStorage for the cart is as we'd expect for the
  // cart being empty
  it('Checking the localStorage to make sure cart is correct', async () => {
    console.log('Checking the localStorage...');

    /**
     **** TODO - STEP 8 **** 
     * At this point he item 'cart' in localStorage should be '[]', check to make sure it is
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
  // Get the cart item from localStorage
  const cart = await page.evaluate(() => {
    return localStorage.getItem('cart');
  });

  // Expect the cart to be empty
  expect(cart).toBe('[]');
  });
});
