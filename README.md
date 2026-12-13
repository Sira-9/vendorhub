# VendorHub - Wedding Vendor Marketplace

A frontend-only wedding vendor marketplace where couples discover, compare and book venues, photographers, caterers, florists, makeup artists, DJs and planners. Vendors manage their listings, bookings and reviews from their own dashboard.

Built as part of a free web development internship project.

## Demo

**Watch the demo on YouTube:** https://youtu.be/rzqLmmRIETY


**Live site:** https://your-username.github.io/vendorhub/ 

## Features

**Core**
- Home page with hero banner, search bar, categories, featured and trending vendors
- 7 vendor categories with sub-services
- Vendor listing with grid/list view, search and category, city and rating filters
- Vendor detail page with portfolio, services, packages and reviews
- Booking system (service, package, date, guests, notes)
- Reviews and ratings
- Login and register for couples and vendors
- User dashboard: my bookings, favorites, recommendations
- Vendor dashboard: stats, accept/decline bookings, reviews, edit listing

**Bonus**
- Price range (budget) filter
- Availability filter by date, with double-booking prevention
- Wishlist / favorites
- Booking confirmation with simulated advance payment
- Dark mode toggle

## Tech Stack

- HTML5 for structure
- CSS3 for styling and responsive layout
- Vanilla JavaScript for all logic
- Font Awesome for icons
- No database: data is kept in JavaScript arrays and saved with `localStorage`

## Project Structure

```
vendorhub/
├── index.html   # Page structure and sections
├── style.css    # Styling, themes, responsive rules
├── script.js    # Data, routing, auth, booking, dashboards
└── README.md
```

## Getting Started

1. Download or clone the repository.
2. Keep the three files in the same folder.
3. Open `index.html` in any modern browser. No install or server is needed.

## Demo Accounts

| Role   | Email            | Password |
|--------|------------------|----------|
| Couple | user@demo.com    | 1234     |
| Vendor | vendor@demo.com  | 1234     |

You can also register new accounts. A new vendor account creates its own listing.

## How Data Works

| Data     | Storage                                                         |
|----------|-----------------------------------------------------------------|
| Vendors  | JS array of objects (id, name, category, location, rating, price range, description, services) |
| Bookings | JS array (id, vendor_id, user_id, service, package, date, status) |
| Reviews  | JS array (id, vendor_id, user_id, rating, comment, timestamp)   |
| Users    | JS array with a simulated login session                         |

Everything is saved to `localStorage`. To reset the app, clear the site data in your browser.

## Design

| Item       | Value                                  |
|------------|----------------------------------------|
| Colors     | Purple `#8B5CF6`, White `#FFFFFF`, Light Purple `#EDE7FF` |
| Fonts      | Sora (headings), DM Sans (body)        |
| Responsive | Works on mobile, tablet and desktop    |

## Future Improvements

- Real backend and database
- Image uploads for vendor portfolios
- Vendor comparison tool
- Real payment gateway
- Email notifications for bookings

## Author

Sindu(Sira-9)
