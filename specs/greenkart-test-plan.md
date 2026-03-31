# GreenKart E-Commerce Application Test Plan

## Application Overview

GreenKart is an e-commerce application for purchasing vegetables and fruits online. The application features a product catalog with search and filtering, shopping cart management, special offers section with pagination, and a checkout process with promo code validation. The application provides a complete user journey from product discovery through to order placement.

## Test Scenarios

### 1. Home Page and Product Browsing

**Seed:** `tests/seed.spec.ts`

#### 1.1. Display and Load Home Page

**File:** `tests/home-page/load-page.spec.ts`

**Steps:**
  1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    - expect: Page title should be 'GreenKart - veg and fruits kart'
    - expect: GreenKart header logo should be visible
    - expect: Search box with placeholder 'Search for Vegetables and Fruits' should be displayed
    - expect: Navigation links (Top Deals, Flight Booking, Cart) should be visible
    - expect: Product grid with multiple vegetables and fruits should be displayed
    - expect: Items and Price counters should show 0
    - expect: Each product card should display: image, name, price, quantity controls, and 'ADD TO CART' button

#### 1.2. Search for Single Product

**File:** `tests/home-page/search-single-product.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box should become active and focused
  2. Type 'carrot'
    - expect: Search should filter products in real-time
    - expect: Only 'Carrot - 1 Kg' product card should be displayed
  3. Clear the search box
    - expect: All products should be displayed again
    - expect: Search results should revert to showing the full product list

#### 1.3. Search for Non-Existent Product

**File:** `tests/home-page/search-nonexistent.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box should be active
  2. Type 'xyz123potato' (a product name that does not exist)
    - expect: No products should be displayed
    - expect: The product grid should be empty or show no results message

#### 1.4. Search with Special Characters

**File:** `tests/home-page/search-special-chars.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box should be active
  2. Type '@#$%' (special characters)
    - expect: Search should handle special characters gracefully
    - expect: No products should match the special characters query

#### 1.5. Case-Insensitive Search

**File:** `tests/home-page/search-case-insensitive.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box should be active
  2. Type 'CARROT' (uppercase)
    - expect: Search should find 'Carrot - 1 Kg' despite different case
    - expect: Product should be displayed same as lowercase search would

#### 1.6. Partial String Search

**File:** `tests/home-page/search-partial-string.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box should be active
  2. Type 'bro' (partial match for Broccoli)
    - expect: Search should find products matching 'bro'
    - expect: 'Broccoli - 1 Kg' should be displayed

### 2. Product Quantity Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. Increase Product Quantity

**File:** `tests/quantity/increase-quantity.spec.ts`

**Steps:**
  1. View the home page with all products
    - expect: Product cards should display quantity spinbutton with default value '1'
  2. Click the '+' button next to the Broccoli product
    - expect: Quantity spinbutton should increase by 1
    - expect: Spinbutton should now show '2'
  3. Click the '+' button multiple times (5 times total)
    - expect: Quantity should increase with each click
    - expect: Final quantity should be '6'

#### 2.2. Decrease Product Quantity

**File:** `tests/quantity/decrease-quantity.spec.ts`

**Steps:**
  1. Click the '+' button to increase Broccoli quantity to 3
    - expect: Quantity should be '3'
  2. Click the '–' button once
    - expect: Quantity should decrease by 1
    - expect: Quantity should now show '2'
  3. Click the '–' button again
    - expect: Quantity should decrease to '1'

#### 2.3. Quantity Cannot Go Below 1

**File:** `tests/quantity/min-quantity-boundary.spec.ts`

**Steps:**
  1. Set Broccoli quantity to 1
    - expect: Quantity spinbutton should show '1'
  2. Click the '–' button
    - expect: Quantity should remain at '1'
    - expect: The button should handle the minimum boundary gracefully

### 3. Add to Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add Single Product to Cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Navigate to home page with all products visible
    - expect: Items counter should show '0'
    - expect: Price counter should show '0'
  2. Click 'ADD TO CART' button for Broccoli
    - expect: Items counter should increase to '1'
    - expect: Price counter should update to '120' (Broccoli price)
    - expect: ADD TO CART button for Broccoli should change state to active

#### 3.2. Add Multiple Different Products

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Start on home page with Items: 0, Price: 0
    - expect: Cart counters should be at 0
  2. Click 'ADD TO CART' for Broccoli (₹120)
    - expect: Items: 1, Price: 120
  3. Click 'ADD TO CART' for Cucumber (₹48)
    - expect: Items: 2, Price: 168
  4. Click 'ADD TO CART' for Tomato (₹16)
    - expect: Items: 3, Price: 184
    - expect: All three products should be added to cart

#### 3.3. Add Same Product Twice

**File:** `tests/cart/add-same-product-twice.spec.ts`

**Steps:**
  1. Navigate to home page
    - expect: Items: 0, Price: 0
  2. Increase Carrot quantity to 3 using '+' button
    - expect: Carrot quantity spinbutton should show '3'
  3. Click 'ADD TO CART' for Carrot with quantity 3
    - expect: Items counter should show correct total
    - expect: Price counter should reflect the quantity and price (₹56 × 3 = ₹168)

#### 3.4. Add Product with Different Quantities

**File:** `tests/cart/add-with-different-quantities.spec.ts`

**Steps:**
  1. Set Broccoli quantity to 2 and add to cart
    - expect: Items: 2, Price: 240 (₹120 × 2)
  2. Set Cauliflower quantity to 3 and add to cart
    - expect: Items count updates correctly
    - expect: Price updates to reflect all items: 240 + 180 (₹60 × 3) = 420

### 4. Cart Page Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. View Empty Cart

**File:** `tests/cart-page/view-empty-cart.spec.ts`

**Steps:**
  1. Navigate to home page
    - expect: Home page loads successfully
  2. Click on 'Cart' link without adding any items
    - expect: Cart page should display 'You cart is empty!' message
    - expect: 'PROCEED TO CHECKOUT' button should be displayed but possibly disabled or normal

#### 4.2. View Cart with Items

**File:** `tests/cart-page/view-cart-with-items.spec.ts`

**Steps:**
  1. Add Carrot (₹56) to cart from home page
    - expect: Items: 1, Price: 56
  2. Click on 'Cart' link
    - expect: Cart page should display the Carrot product
    - expect: Product details should show: name, price (₹56), quantity (1 No.), and total (₹56)
    - expect: A remove button (×) should be visible for each item
    - expect: 'PROCEED TO CHECKOUT' button should be prominent

#### 4.3. Remove Item from Cart

**File:** `tests/cart-page/remove-item.spec.ts`

**Steps:**
  1. Add multiple items to cart and navigate to cart page
    - expect: Multiple items should be visible in cart
  2. Click the '×' button next to Carrot
    - expect: Carrot should be removed from the cart
    - expect: Cart list should be updated
    - expect: Cart summary should recalculate totals

#### 4.4. Remove All Items from Cart

**File:** `tests/cart-page/remove-all-items.spec.ts`

**Steps:**
  1. Add two items to cart (e.g., Broccoli and Carrot) and view cart
    - expect: Both items should be in the cart list
  2. Click the '×' button for Broccoli
    - expect: Broccoli should be removed
  3. Click the '×' button for Carrot
    - expect: Carrot should be removed
    - expect: Cart should now show empty message 'You cart is empty!'

### 5. Checkout Page - Order Summary and Promo Codes

**Seed:** `tests/seed.spec.ts`

#### 5.1. View Checkout Page with Items

**File:** `tests/checkout/view-checkout-page.spec.ts`

**Steps:**
  1. Add Carrot (₹56, qty 1) to cart and click 'Cart' link
    - expect: Cart page displays item with Carrot product
  2. Click 'PROCEED TO CHECKOUT' button
    - expect: Checkout page should load
    - expect: Page URL should change to include checkout
    - expect: Order details table should display: Carrot - 1 Kg, Quantity: 1, Price: 56, Total: 56

#### 5.2. View Order Summary

**File:** `tests/checkout/order-summary.spec.ts`

**Steps:**
  1. Add multiple items: Broccoli (₹120) × 2 and Cucumber (₹48) × 1 to cart, then proceed to checkout
    - expect: Order summary should show: No. of Items: 3
    - expect: Total Amount: 288 (120×2 + 48)
    - expect: Discount: 0%
    - expect: Total After Discount: 288

#### 5.3. Apply Invalid Promo Code

**File:** `tests/checkout/invalid-promo-code.spec.ts`

**Steps:**
  1. Navigate to checkout page with items
    - expect: Promo code input field should be visible
  2. Enter 'INVALID123' in promo code field
    - expect: Input field should accept the text
  3. Click 'Apply' button
    - expect: Error message 'Invalid code ..!' should appear
    - expect: Discount should remain at 0%
    - expect: Total amount should remain unchanged

#### 5.4. Apply Valid Promo Code (if available)

**File:** `tests/checkout/valid-promo-code.spec.ts`

**Steps:**
  1. Navigate to checkout page with items in cart
    - expect: Order summary should display with no discount applied initially
  2. Research and enter a valid promo code (note: the application may not have active promo codes)
    - expect: If code is valid: discount percentage should apply
    - expect: Total After Discount should be less than Total Amount
    - expect: Error message should not appear

#### 5.5. Promo Code Field Acceptance

**File:** `tests/checkout/promo-code-field-tests.spec.ts`

**Steps:**
  1. Navigate to checkout page
    - expect: Promo code input field should be empty and ready for input
  2. Try entering special characters like '@!#$%'
    - expect: Field should accept or reject special characters appropriately
    - expect: Apply button should handle accordingly
  3. Try entering very long string (100+ characters)
    - expect: Field should have reasonable character limit
    - expect: System should handle gracefully

### 6. Top Deals / Offers Section

**Seed:** `tests/seed.spec.ts`

#### 6.1. Navigate to Top Deals

**File:** `tests/offers/navigate-offers.spec.ts`

**Steps:**
  1. Navigate to home page
    - expect: Home page should load successfully
  2. Click on 'Top Deals' link
    - expect: Page should navigate to offers section
    - expect: URL should include '#/offers'
    - expect: Offers page should display a table with products
    - expect: Table columns should include: Veg/fruit name, Price, Discount price

#### 6.2. View Offers Table with Pagination

**File:** `tests/offers/pagination-display.spec.ts`

**Steps:**
  1. Navigate to Top Deals page
    - expect: Table should display 5 products per page (default)
    - expect: Pagination controls should show: First, Previous, 1 (current), 2, 3, 4, Next, Last buttons
    - expect: Initial state: First, Previous buttons should be disabled
    - expect: Next and Last buttons should be enabled

#### 6.3. Navigate Using Pagination - Next Page

**File:** `tests/offers/pagination-next.spec.ts`

**Steps:**
  1. View Top Deals page showing 5 products
    - expect: Products like Wheat, Tomato, Strawberry, Rice, Potato should be visible
  2. Click 'Next' button
    - expect: Page 2 products should load
    - expect: Different products should be displayed
    - expect: Previous and First buttons should now be enabled

#### 6.4. Navigate Using Pagination - Last Page

**File:** `tests/offers/pagination-last.spec.ts`

**Steps:**
  1. On Top Deals page
    - expect: Pagination controls should be visible
  2. Click 'Last' button
    - expect: Last page of products should display
    - expect: Products should show the final set of items
    - expect: Next and Last buttons should be disabled

#### 6.5. Change Page Size

**File:** `tests/offers/page-size-change.spec.ts`

**Steps:**
  1. View Top Deals page with default 5 items per page
    - expect: 5 products should be displayed
  2. Click on 'Page size:' dropdown and select '10'
    - expect: 10 products should now display on the first page
    - expect: Pagination should adjust accordingly
  3. Click on 'Page size:' dropdown and select '20'
    - expect: 20 products should display per page
    - expect: Pagination controls should update

#### 6.6. Search in Offers Table

**File:** `tests/offers/offers-search.spec.ts`

**Steps:**
  1. View Top Deals page
    - expect: Search field should be visible
  2. Type 'Rice' in the search box
    - expect: Table should filter to show only Rice product
    - expect: Pagination should show only 1 result or single page
  3. Clear the search box
    - expect: All products should reappear
    - expect: Pagination should restore to original state

#### 6.7. Sort by Column - Veg/Fruit Name

**File:** `tests/offers/sort-by-name.spec.ts`

**Steps:**
  1. View Top Deals page showing products sorted by name descending
    - expect: Alert should indicate 'Sorted by name: descending order'
  2. Click on 'Veg/fruit name' column header
    - expect: Products should sort in ascending order by name
    - expect: Sort order should reverse or change

#### 6.8. Sort by Column - Price

**File:** `tests/offers/sort-by-price.spec.ts`

**Steps:**
  1. View Top Deals page
    - expect: Price column header should be clickable
  2. Click on 'Price' column header
    - expect: Products should sort by price
    - expect: Sort order should be ascending or descending as per column settings

#### 6.9. Sort by Column - Discount Price

**File:** `tests/offers/sort-by-discount.spec.ts`

**Steps:**
  1. View Top Deals page
    - expect: Discount price column header should be clickable
  2. Click on 'Discount price' column header
    - expect: Products should sort by discount price
    - expect: Products should be reordered accordingly

#### 6.10. Delivery Date Selection

**File:** `tests/offers/delivery-date.spec.ts`

**Steps:**
  1. Scroll to Delivery Date section on offers page
    - expect: Delivery Date controls should be visible
    - expect: Month (MM), Day (DD), and Year (YYYY) input spinbuttons should be present
    - expect: Calendar icon buttons should be available
  2. Modify the month spinbutton from '03' to '05'
    - expect: Month should change to '05'
    - expect: Delivery date should update accordingly

### 7. Navigation and External Links

**Seed:** `tests/seed.spec.ts`

#### 7.1. Navigate to Flight Booking

**File:** `tests/navigation/flight-booking-link.spec.ts`

**Steps:**
  1. From home page, observe the navigation links
    - expect: 'Flight Booking' link should be visible in header
  2. Click on 'Flight Booking' link
    - expect: External page should load (https://rahulshettyacademy.com/dropdownsPractise/)
    - expect: New tab or window may open depending on link target
    - expect: User should be able to interact with Flight Booking page

#### 7.2. Navigate to QA Career Meetup

**File:** `tests/navigation/qa-career-meetup.spec.ts`

**Steps:**
  1. From home page, look for QA career announcement link
    - expect: Banner with 'Join Rahul Shetty for a QA Career Meetup in CHENNAI — Book Your Spot' should be visible
  2. Click on the meetup link
    - expect: External link should navigate to http://qasummit.org/
    - expect: External page should load successfully

#### 7.3. Return to Home Page

**File:** `tests/navigation/return-home.spec.ts`

**Steps:**
  1. Navigate to Top Deals page
    - expect: Offers page should load
  2. Click on 'GREENKART' logo/header
    - expect: User should return to home page
    - expect: Product grid should display all products
    - expect: Cart counters should return to home state

### 8. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 8.1. Add to Cart Button State Change

**File:** `tests/edge-cases/add-to-cart-state.spec.ts`

**Steps:**
  1. View home page with all products
    - expect: All 'ADD TO CART' buttons should be in same state
  2. Click 'ADD TO CART' for Broccoli
    - expect: Broccoli's button should change state to 'active'
    - expect: Other products' buttons should remain unchanged

#### 8.2. Cart Persistence on Page Refresh

**File:** `tests/edge-cases/cart-persistence.spec.ts`

**Steps:**
  1. Add Carrot to cart and note the Items and Price counters
    - expect: Items: 1, Price: 56
  2. Refresh the page
    - expect: Cart should be cleared or persisted depending on application design
    - expect: Items and Price counters should reflect current state

#### 8.3. Search Box with Numeric Input

**File:** `tests/edge-cases/search-numeric.spec.ts`

**Steps:**
  1. Click on home page search box
    - expect: Search box should be active
  2. Type '123' (numbers)
    - expect: Search should handle numeric input
    - expect: No products should match numeric query

#### 8.4. Multiple Tabs/Windows Behavior

**File:** `tests/edge-cases/multiple-tabs.spec.ts`

**Steps:**
  1. Open home page in tab 1 and add Broccoli to cart
    - expect: Items: 1, Price: 120
  2. Open home page in tab 2
    - expect: Cart state behavior should be consistent: either shared or independent per tab
  3. Add Carrot to cart in tab 2
    - expect: Each tab should show appropriate cart state

#### 8.5. Empty Promo Code Submission

**File:** `tests/edge-cases/empty-promo-code.spec.ts`

**Steps:**
  1. Navigate to checkout page with items
    - expect: Promo code field should be visible and empty
  2. Click 'Apply' button without entering any promo code
    - expect: System should handle gracefully
    - expect: Either show error or no change to discount/price

#### 8.6. Whitespace in Promo Code

**File:** `tests/edge-cases/whitespace-promo.spec.ts`

**Steps:**
  1. Navigate to checkout page
    - expect: Promo code input should be ready
  2. Enter only spaces '     ' in promo code field
    - expect: System should handle whitespace appropriately
    - expect: Should either show error or treat as invalid code
