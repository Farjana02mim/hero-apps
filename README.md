# Hero Apps 🚀

**Hero Apps** is a modern **Single Page Application (SPA)** built with **React** and **React Router**, designed to provide a seamless app browsing experience.  
It allows users to explore, search, and manage mobile apps, simulating a real-world app store with interactive features and smooth transitions.

---

## 🔹 Features

- **Home Page & Trending Apps**
  - Displays popular and trending apps dynamically.
  - Smooth **loading spinner** while fetching data for enhanced UX.

- **All Apps Page**
  - Browse all available apps with **search**, **filter**, and **sorting** functionality.
  - Clean and responsive app grid layout.

- **App Details Page**
  - Detailed information about each app: description, downloads, ratings, reviews.
  - **Interactive charts** using **Recharts** for performance metrics.
  - Dynamic routing (`/appDetails/:id`) for unique app pages.

- **Wishlist & Installed Apps**
  - Add apps to wishlist or mark as installed.
  - **LocalStorage** persistence across sessions.
  - **Toast notifications** for uninstall or remove actions.

- **Loading Spinner & Smooth Transitions**
  - **RingLoader spinner** shows during page changes and data fetching.
  - Handles edge cases like navigation from error pages.

- **Error Handling**
  - Dedicated **ErrorPage** and **ErrorApp** components for invalid routes.
  - Prevents app crashes and guides users back to valid pages.

- **Responsive Design**
  - Fully mobile-friendly layout.
  - Navbar and Footer adjust seamlessly to all screen sizes.

- **Notifications**
  - Integrated **react-toastify** for instant feedback on user actions.

---

## 🛠 Technology Stack

- **React** – Component-based UI development
- **React Router DOM** – Client-side routing and dynamic pages
- **Recharts** – Interactive charts for app statistics
- **Tailwind CSS / DaisyUI** – Responsive styling and components
- **LocalStorage** – Persisting wishlist and installation state
- **React-Toastify** – User notifications
- **JSON** – Mock data for apps


