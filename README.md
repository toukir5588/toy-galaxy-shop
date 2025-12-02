

# 🌟 Toy-Galaxy (Toy-Topia) — Local Kids' Toy Store Platform

## 🎯 Project Purpose

**ToyTopia** is a vibrant and playful online marketplace that connects families with local toy sellers.
This platform allows users to browse various toys, view detailed information, and give feedback or ratings for their purchases.
By focusing on user convenience and engaging experiences, **ToyTopia** encourages creativity and supports local businesses.

---

## 🔗 Live URL

👉 [https://toy-galaxy-d10c1.web.app/](https://toy-galaxy-d10c1.web.app/)

---

## 🚀 Core Features

* **Responsive Design:**
  Fully responsive across mobile, tablet, and desktop for a seamless experience.
* **Authentication:**
  Firebase authentication with Email/Password and Google Sign-In.
* **Protected Routes:**
  Toy Details and My Profile pages are protected — unauthenticated users are redirected to the login page.
* **Dynamic Navbar:**
  Displays site name, Home, and My Profile links.
  If logged in — shows user photo and name (on hover); if not — shows Login button.
* **Home Page:**

  * Vibrant slider (using DaisyUI) with at least 3 slides showing toys.
  * Popular Toy section with at least 6 toys displayed in card layout.
  * Two additional sections (e.g., Super Clients, Productive Users).
* **Toy Details Page:**
  A protected route showing complete toy information and a **“Try Now”** form (name, email).
  On submission, it shows a success alert.
* **My Profile Page:**
  Protected route showing user info (name, email, photoURL) with an update form using Firebase’s `updateProfile()` method.
* **Footer:**
  Attractive design with Terms & Conditions, Privacy Policy, and social media links.
* **404 Page:**
  Custom Not Found page for invalid routes.
* **Extra Route:**
  Includes one meaningful protected route (e.g., `/my-order`).
* **Dynamic Title:**
  Each page dynamically updates the document title.
* **Password Features:**

  * Registration enforces strong passwords (Uppercase, Lowercase, Min 6 chars).
  * Show/Hide password toggle using an eye icon.
  * “Forgot Password” feature with pre-filled email and Gmail redirection for reset.
* **Environment Variables:**
  Firebase configuration keys securely stored in `.env`.
* **Error Handling:**
  Toast or SweetAlert notifications for success and error messages.
* **GitHub Commits:**
  At least 10 meaningful commits with descriptive messages.

---

## 🧩 Technologies Used

| Technology         | Description                        |
| ------------------ | ---------------------------------- |
| **React**          | Frontend library for UI components |
| **React Router**   | Client-side routing                |
| **Firebase**       | Authentication & Hosting           |
| **TailwindCSS**    | Styling framework                  |
| **DaisyUI**        | UI component library for Tailwind  |
| **React Toastify** | Notifications for success/error    |
| **Swiper**         | Responsive carousel/slider         |
| **React Spinners** | Loading animations                 |
| **React Icons**    | Icon library                       |
| **Vite**           | Fast development environment       |

### 📦 Dependencies (from `package.json`)

```json
{
  "@react-icons/all-files": "^4.1.0",
  "@tailwindcss/vite": "^4.1.15",
  "daisyui": "^5.3.7",
  "firebase": "^12.4.0",
  "install": "^0.13.0",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-icons": "^5.5.0",
  "react-router": "^7.9.4",
  "react-spinners": "^0.17.0",
  "react-toastify": "^11.0.5",
  "swiper": "^12.0.3",
  "tailwindcss": "^4.1.15"
}
```

---



---

## 🧠 Key Implementations

1. **My Profile:** Protected route with user info and update form using Firebase `updateProfile()`.
2. **Password Toggle:** Eye icon toggle on registration form.
3. **Forgot Password:** Pre-fills email and redirects to Gmail for password reset.

---

## ⚙️ Firebase Deployment

* Hosted on **Firebase Hosting**
* Firebase Authentication implemented
* `.env` file used to store Firebase config keys safely

---

## 🔒 Notes

* Protected routes persist even on reload using `onAuthStateChanged`.
* All success/error notifications handled via **React Toastify**.
* Minimum **10 meaningful Git commits** with clear messages.

---





## 💡 Extra Suggestions

* Add **SEO metadata** (React Helmet or similar).
* Add **Loading Skeletons** for smoother UX.
* Implement **Dark Mode** toggle (DaisyUI supports this easily).
* Create a **wishlist or cart** feature for next phase.

---

**🧸 Toy-Galaxy – Play. Learn. Imagine. Support Local.**

