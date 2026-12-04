# SauceDemo test plan

## Application and scope

[SauceDemo](https://www.saucedemo.com/) is a demo storefront with authentication, a product catalog, a cart, and a simulated checkout. The suite covers browser behavior in Chromium across Login, Products, Cart, Checkout, and Logout & Navigation.

Each case starts in a fresh browser context and uses the public demo accounts from `.env`. High-priority cases cover core shopping flows and access restrictions. Medium-priority cases cover validation, sorting, and secondary navigation.

## Login test cases

Automated in [`login.spec.ts`](tests/login.spec.ts). Start from the login page in each case.

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| LOGIN-01 | Standard user sign-in | Open the login page, enter the standard demo credentials, and submit. | The browser opens `/inventory.html` and shows the Products title. | High |
| LOGIN-02 | Locked account | Submit the locked demo username with the valid demo password. | The browser stays on the login page and shows the locked-account error. | High |
| LOGIN-03 | Wrong password | Submit the standard username with an invalid password. | The browser stays on the login page and shows the credentials mismatch error. | High |
| LOGIN-04 | Missing username | Leave the username blank, enter the valid demo password, and submit. | The browser stays on the login page and shows the username-required error. | Medium |
| LOGIN-05 | Missing password | Enter the standard username, leave the password blank, and submit. | The browser stays on the login page and shows the password-required error. | Medium |
| LOGIN-06 | Delayed sign-in | Submit `performance_glitch_user` with the valid demo password. | The browser opens `/inventory.html` and shows the Products title after the delayed response. | Medium |

## Products test cases

Automated in [`products.spec.ts`](tests/products.spec.ts). Sign in as the standard user before each Products case.

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| PRODUCTS-01 | Catalog display | Open Products and inspect the catalog. | All six expected product names appear in the default A to Z order, and every card has a dollar price. | High |
| PRODUCTS-02 | Name sort A to Z | Switch to Z to A, then select Name (A to Z). | The six product names appear in ascending alphabetical order. | Medium |
| PRODUCTS-03 | Name sort Z to A | Select Name (Z to A). | The six product names appear in descending alphabetical order. | Medium |
| PRODUCTS-04 | Price sort low to high | Record each catalog product and its price, then select Price (low to high). | The same products are listed in ascending numeric price order, and each keeps its original price. Either order is accepted for equally priced products. | Medium |
| PRODUCTS-05 | Price sort high to low | Record each catalog product and its price, then select Price (high to low). | The same products are listed in descending numeric price order, and each keeps its original price. Either order is accepted for equally priced products. | Medium |
| PRODUCTS-06 | Product details | Read the Backpack card description and price, then open the product. | An item details URL opens and shows the same name, description, and price. | High |

## Cart test cases

Automated in [`cart.spec.ts`](tests/cart.spec.ts). Sign in as the standard user before each Cart case.

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| CART-01 | Empty cart | Open the cart before adding anything. | Your Cart opens with zero items and the badge is hidden. | Medium |
| CART-02 | Add one product | Read the Backpack price on Products, add it, and open the cart. | The Backpack is the only item, its quantity is one, its price matches Products, and the badge shows 1. | High |
| CART-03 | Add from product details | Open the Bike Light details page, add it, and open the cart. | The Bike Light is the only item and the badge shows 1. | High |
| CART-04 | Remove from Products | Add the Backpack, confirm the badge shows 1, remove it from Products, and open the cart. | The badge is hidden and the cart has zero items. | High |
| CART-05 | Remove from Cart | Add the Backpack and Bike Light, open the cart, verify both items, and remove the Backpack. | The badge shows 2 before removal. After removal, only the Bike Light remains and the badge shows 1. | High |
| CART-06 | Continue Shopping | Add the Backpack, open the cart, choose Continue Shopping, and reopen the cart. | Products opens, the badge stays at 1, and the Backpack remains in the cart. | Medium |

## Checkout test cases

Automated in [`checkout.spec.ts`](tests/checkout.spec.ts). Sign in as the standard user before each Checkout case. Use sample customer details for the checkout form.

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| CHECKOUT-01 | Complete an order | Add the Backpack, verify it in the cart, enter all checkout fields, review the overview, select Finish, then select Back Home and reopen the cart. | The Backpack appears in the overview, the order confirmation appears, Back Home opens Products, and the reopened cart is empty with no badge. | High |
| CHECKOUT-02 | Review totals | Add the Backpack and Bike Light, enter all checkout fields, and inspect the overview. | Both items are listed, the subtotal is $39.98, tax is $3.20, and the total is $43.18. | High |
| CHECKOUT-03 | Missing first name | Start checkout with the Backpack and submit with the first name blank. | The checkout information page shows the first-name-required error. | Medium |
| CHECKOUT-04 | Missing last name | Start checkout with the Backpack and submit with the last name blank. | The checkout information page shows the last-name-required error. | Medium |
| CHECKOUT-05 | Missing postal code | Start checkout with the Backpack and submit with the postal code blank. | The checkout information page shows the postal-code-required error. | Medium |
| CHECKOUT-06 | Cancel checkout | Start checkout with the Backpack and select Cancel on the information page. | The cart reopens with the Backpack and the badge still shows 1. | Medium |

## Logout & Navigation test cases

Automated in [`navigation.spec.ts`](tests/navigation.spec.ts). Sign in as the standard user for cases that start in an authenticated session.

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| NAV-01 | Logout | Sign in, open the menu on Products, and select Logout. | The browser returns to the login page and the Login button is visible. | High |
| NAV-02 | Cart requires login | Open `/cart.html` directly in a fresh browser context. | The browser redirects to the login page and shows the message that Cart requires login. | High |
| NAV-03 | Products requires login after logout | Sign in, log out using the menu, and open `/inventory.html` directly. | The browser redirects to the login page and shows the message that Products requires login. | High |
| NAV-04 | Return from product details | Sign in, open the Backpack details, and select Back to products. | The browser returns to the Products catalog and the Backpack is listed. | Medium |
| NAV-05 | All Items menu navigation | Sign in, open the cart, then open the menu and select All Items. | The browser returns to the Products catalog. | Medium |
| NAV-06 | Browser Back after logout | Sign in, log out from Products, and use the browser's Back button. | The login page is shown and the product cards are absent. | High |

## Out of scope

- Firefox, WebKit, and mobile browser coverage.
- Password recovery, account registration, and real payment processing.
- Storefront API coverage, accessibility testing, and load testing. Sauce Labs' sample app documentation describes the browser app and provides no public storefront API contract.

## Optional coverage

| Test ID | Description | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- |
| VISUAL-01 | Compare the login page with a baseline | Run the visual spec in Chromium on macOS and open the login page. | The login page matches the reference screenshot. | Medium |

The visual check runs separately from the 30 functional cases because screenshot rendering varies across operating systems.

## Test risks

| Risk | Effect on the suite |
| --- | --- |
| Public demo availability | Network errors or SauceDemo outages can interrupt browser tests. |
| Changes to the demo catalog | Changes to product names can require updates to catalog and name-sort expectations. Checkout totals use fixed prices. Price-sort cases read prices from the starting catalog. |
| Variable delay for the performance glitch account | The delayed sign-in case allows extra time for the inventory URL and title to appear. It verifies eventual sign-in. |

## Summary

The suite contains 30 automated cases, six per assignment area. Coverage includes a complete purchase through order confirmation and cart clearing, along with validation errors, cancellation, and access checks after logout. See the [README](README.md#view-the-html-report) for how to view the results from the latest run.
