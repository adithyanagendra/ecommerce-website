# Cartora: E-commerce Storefront

A responsive e-commerce website built with React. Shoppers can browse a product catalogue, search with instant suggestions, filter and sort results, read product details and reviews, manage a cart and wishlist, and place orders through a simulated checkout.

Cartora is a fictional demo store. Product data comes from the public DummyJSON API, and orders and payments are simulated entirely in the browser.

## Features

- **Navigation and search**: sticky navbar with a category menu, wishlist and cart counters, a mobile menu, and a search box with debounced suggestions that can be navigated with the keyboard.
- **Home page**: hero section, shop-by-category tiles, top-rated products and the biggest current deals.
- **Shop page**: text search, category, price range and minimum rating filters, five sort orders, result count and pagination. Every filter is stored in the URL query string, so result pages can be bookmarked and shared. On small screens the filters open in a drawer, and an empty state offers a one-click reset.
- **Product details**: image gallery with thumbnails, discounted and original price, rating, stock status, brand, quantity selector, add to cart, buy now, wishlist toggle, warranty, shipping and return information, customer reviews, related products and breadcrumbs.
- **Cart**: quantity changes limited by available stock, remove or move items to the wishlist, subtotal, free-shipping progress, tax and total. The cart is saved in `localStorage`.
- **Checkout**: shipping form with inline validation, standard or express delivery, and a choice of cash on delivery, UPI or card. Payment is clearly labelled as simulated and no payment details are ever requested.
- **Orders**: placing an order clears the cart, saves the order in `localStorage` and shows a confirmation page with the order ID. The Orders page lists past orders.
- **Experience details**: wishlist page, 404 page, toast notifications, loading skeletons, error states with retry, scroll to top on navigation, and accessible markup (labelled controls, alt text, visible focus styles and a skip link).

## Tech stack

- React 19 and Vite 8
- React Router 7 (`react-router-dom`)
- React Icons
- Hand-written, mobile-first CSS with custom properties (no UI framework)
- Vitest, React Testing Library and jsdom
- ESLint 10 with a flat config and the React Hooks and React Refresh plugins

## Project structure

```
ecommerce-website/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/              DummyJSON service module
│   ├── components/
│   │   ├── cart/         Cart items, price breakdown, free-shipping progress
│   │   ├── checkout/     Shipping form, delivery and payment options
│   │   ├── common/       Shared UI: price, rating, breadcrumbs, states, toasts
│   │   ├── home/         Hero, perks, category tiles, product sections
│   │   ├── layout/       Layout, navbar, category menu, mobile menu, footer
│   │   ├── order/        Order cards and item lists
│   │   ├── product/      Product card, grid, gallery, details, reviews, skeletons
│   │   ├── search/       Search box with suggestions
│   │   └── shop/         Filter panel, active filters, sorting, pagination
│   ├── context/          Catalogue, cart, wishlist, orders and toast providers
│   ├── hooks/            Custom hooks for debouncing, URL filters, forms and storage
│   ├── pages/            Route-level pages
│   ├── reducers/         Cart reducer
│   ├── styles/           Design tokens and global styles
│   ├── test/             Test setup, fixtures and helpers
│   ├── utils/            Filtering, sorting, pricing, validation and formatting
│   ├── App.jsx           Route definitions
│   ├── constants.js      Store settings such as fees, tax rate and page size
│   └── main.jsx          Application entry point
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

Each component imports its own stylesheet from the same folder.

## Getting started

Requirements: Node.js 22.22+, 24.15+ or 26+ (see `engines` in `package.json`) and npm.

```bash
npm install
npm run dev
```

Vite prints the local address of the development server, which is http://localhost:5173 by default.

## Scripts

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the Vite development server        |
| `npm run build`      | Create a production build in `dist/`     |
| `npm run preview`    | Serve the production build locally       |
| `npm run lint`       | Lint the project with ESLint             |
| `npm test`           | Run the test suite once                  |
| `npm run test:watch` | Run the tests in watch mode              |

## Tests

The tests run with Vitest and React Testing Library in a jsdom environment. `fetch` is replaced by a mock that serves fixture data, so the suite never makes network requests.

- `reducers/cartReducer.test.js`: adding and merging items, stock limits, quantity updates, removing and clearing
- `utils/catalog.test.js`: search, filters, sorting, pagination and URL query parsing
- `utils/pricing.test.js`: discounts, free-shipping threshold, delivery fees, tax and totals
- `utils/validation.test.js`: checkout form validation rules
- `api/products.test.js`: request URLs and error handling in the service module
- `components/product/ProductCard.test.jsx`: price display, add to cart, out-of-stock state and wishlist toggle
- `components/search/SearchBar.test.jsx`: debounced suggestions, keyboard selection, search submission and Escape
- `pages/ShopPage.test.jsx`: filters and sorting read from the URL, category filtering and the empty state reset
- `pages/CheckoutPage.test.jsx`: inline validation errors and placing an order from start to finish
- `App.test.jsx`: every route renders inside the full application shell

```bash
npm test
```

## Data source

Product data comes from [DummyJSON](https://dummyjson.com), a free public API with sample data. All requests go through `src/api/products.js`:

- `GET /products?limit=0&select=...` loads the full catalogue once, with only the fields needed for listings. The result is kept in React context, so search, filtering and sorting run instantly on the client.
- `GET /products/categories` loads the category list.
- `GET /products/{id}` loads the complete record for a product page, including images, reviews and warranty, shipping and return information.

DummyJSON prices are in US dollars, so prices are formatted as USD with `Intl.NumberFormat`, and sale prices are derived from `price` and `discountPercentage`. Brand and product names belong to the sample data. The cart, wishlist and order history are stored in the browser's `localStorage` and are never sent to a server.
