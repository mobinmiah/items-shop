# Items Shop - Next.js E-Commerce Application

A modern, full-stack e-commerce application built with Next.js 16 (App Router), Express.js, and styled with Tailwind CSS and DaisyUI. This application demonstrates authentication, CRUD operations, and a beautiful responsive UI.

## Project Description

Items Shop is a simple yet powerful e-commerce platform where users can browse items, view detailed information about each product, and manage their inventory. The application features:

- A beautiful landing page with 7 engaging sections
- Public browsing of items with detailed product pages
- Mock authentication system using cookies
- Protected routes for authenticated users
- Full CRUD functionality for item management
- Real-time toast notifications
- Responsive design that works on all devices

## Technologies Used

- **Frontend:** Next.js 16 (App Router), React 19
- **Backend:** Express.js
- **Styling:** Tailwind CSS, DaisyUI
- **State Management:** React Hooks
- **Authentication:** Cookie-based sessions (js-cookie)
- **Notifications:** React Hot Toast
- **Image Optimization:** Next.js Image component

## Features Implemented

### Core Features

1. **Authentication System**

   - Mock login with hardcoded credentials
   - Cookie-based session storage
   - Protected routes with authentication checks
   - Automatic redirect for unauthenticated users
   - Login/Logout functionality in Navbar
   - **Demo Credentials:**
     - Email: `user@example.com`
     - Password: `123456`

2. **Item List Page** (Public)

   - Fetches items from Express.js API
   - Grid layout with responsive design
   - Item cards showing image, name, description, price, and category
   - Hover effects and smooth transitions
   - Click to view item details

3. **Item Details Page** (Public)

   - Full product information display
   - Large product images
   - Detailed descriptions
   - Category badges
   - Price information
   - Action buttons (Add to Cart, Wishlist)
   - Back navigation

4. **Add Item Page** (Protected)

   - Only accessible when logged in
   - Form validation
   - Fields: Name, Description, Price, Image URL, Category
   - Real-time form state management
   - Toast notifications on success/error
   - Automatic redirect after successful submission
   - Loading states during submission

5. **Express.js Backend API**
   - RESTful API endpoints
   - In-memory data storage
   - CORS enabled for cross-origin requests
   - Pre-populated with 6 sample items
   - **API Endpoints:**
     - `GET /api/items` - Get all items
     - `GET /api/items/:id` - Get single item
     - `POST /api/items` - Create new item
     - `DELETE /api/items/:id` - Delete item

### Additional Enhancements

- **Toast Notifications:** Success and error messages using react-hot-toast
- **Loading States:** Spinners during data fetching and form submissions
- **Responsive Design:** Mobile-first approach with breakpoints for all screen sizes
- **Image Optimization:** Using Next.js Image component with Unsplash integration
- **Navigation:** Smooth navigation between pages with Next.js Link
- **Error Handling:** Graceful error handling with 404 pages
- **UI/UX:** Modern design with DaisyUI components and smooth animations

## Setup & Installation

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation Steps

1. **Clone the repository:**

   ```
   git clone <repository-url>
   cd items-shop
   ```

2. **Install dependencies:**

   ```
   npm install
   ```

3. **Start the Express.js backend server:**

   ```
   node server.cjs
   ```

   The API server will run on `http://localhost:5000`

4. **Start the Next.js development server** (in a new terminal):

   ```
   npm run dev
   ```

   The application will run on `http://localhost:3000`

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

### For Visitors (No Login Required)

1. Visit the landing page to learn about the platform
2. Click "Browse Items" or navigate to `/items`
3. Browse through the item catelog
4. Click on any item card to view detailed information

### For Authenticated Users

1. Click the "Login" button in the Navbar
2. Enter credentials:
   - Email: `user@example.com`
   - Password: `123456`
3. After login, you'll be redirected to the items page
4. Click "Add New Item" to access the protected form
5. Fill in the item details:
   - Name (required)
   - Description (required)
   - Price (required)
   - Image URL (optional - defaults to placeholder)
   - Category (optional)
6. Submit the form to add the item
7. You'll see a success toast notification
8. The page will automatically redirect to the items list
9. Your new item will appear in the catalog

### Managing Session

- Click "Logout" in the Navbar to end your session
- Sessions expire after 1 day
- Attempting to access `/add-item` without login will redirect to login page

## Brief Feature Explanations

### Authentication Flow

- Uses `js-cookie` to store session data in browser cookies
- Login page validates credentials against hardcoded values
- On successful login, user email is stored in a cookie with 1-day expiration
- Protected routes check for cookie presence using `useEffect`
- Navbar dynamically shows Login/Logout based on authentication state

### Data Fetching

- Uses Next.js 16 App Router with async Server Components
- Items list and details pages use `fetch` with `cache: 'no-store'` for fresh data
- Error handling returns empty arrays or null for failed requests
- Client components use `useState` and `useEffect` for dynamic behavior

### Form Handling

- Controlled components with `useState` for form data
- Real-time validation with HTML5 required attributes
- Async form submission with loading states
- Toast notifications for user feedback
- Automatic form reset after successful submission

### Responsive Design

- Mobile-first CSS approach
- DaisyUI components adapt to screen sizes
- Grid layouts change columns based on breakpoints:
  - Mobile: 1 column
  - Tablet (sm): 2 columns
  - Desktop (lg): 3 columns
- Navbar collapses to hamburger menu on mobile

### Toast Notifications

- Implemented with `react-hot-toast`
- Success messages: Green toast, auto-dismiss
- Error messages: Red toast, manual dismiss
- Positioned at top-right corner
- Appears on:
  - Successful item creation
  - Failed item creation
  - Authentication errors

## Future Enhancements

Potential improvements for the application:

- Implement NextAuth.js for social login (Google, GitHub)
- Add database integration (MongoDB, PostgreSQL)
- Implement shopping cart functionality
- Add user registration
- Enable item editing and deletion from UI
- Add search and filter functionality
- Implement pagination for items list
- Add image upload functionality
- Create admin dashboard
- Add payment integration
- Implement wishlist functionality
- Add product reviews and ratings

## Troubleshooting

### Common Issues

**Problem:** Items not loading on `/items` page

- **Solution:** Make sure the Express.js server is running on port 5000

**Problem:** "Failed to fetch" error

- **Solution:** Check that both servers are running (Next.js on 3000, Express on 5000)

**Problem:** Images not displaying

- **Solution:** Using `unoptimized` prop for external images from Unsplash

**Problem:** Authentication not working

- **Solution:** Clear browser cookies and try logging in again

**Problem:** Toast notifications not appearing

- **Solution:** Ensure `<Toaster />` component is included in the page
