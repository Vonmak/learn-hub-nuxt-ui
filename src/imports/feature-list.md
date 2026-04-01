. Routing & Navigation
No routing despite react-router in dependencies
Single page only; no course detail, category, or other pages
Navbar links (Explore, My Learning) and footer links (#) don’t navigate
Add: Set up React Router with routes for Home, Courses, Course Detail, Category, About, Contact, etc.

2. Search
Hero and Navbar search inputs don’t do anything
No search logic, filtering, or results
Add: Search state, filtering by query/category/level, and a results page or section.

3. Course Detail Page
CourseCard has cursor-pointer but no click handler or navigation
No page for course info, curriculum, instructor, enrollment
Add: Course detail route and page, and onClick/Link on CourseCard to navigate.

4. Category Filtering
Category cards don’t filter or navigate
“View All Courses” button has no behavior
Add: Category routes and/or filters, and wire “View All Courses” to a courses listing page.

5. Authentication
“Sign In” and user icon don’t do anything
No login, signup, or user state
Add: Auth flow (login/signup), user context, and protected routes for “My Learning”.

6. User Actions
No enroll, add to cart, or wishlist
No “My Learning” dashboard
Add: Enrollment/cart/wishlist actions and a “My Learning” page.

7. Mobile Navigation
Hamburger menu in Navbar has no behavior
No mobile drawer or menu
Add: Mobile menu (e.g. Sheet/Drawer) that opens from the hamburger icon.

8. Footer Links
All footer links use href="#"
Add: Real routes or pages for About, Contact, Help Center, FAQs, Terms, Privacy, etc.

9. Instructor CTA
“Start Teaching Today” and “Become Instructor” links don’t do anything
Add: Instructor signup/onboarding page or flow.

10. Data Layer
All data is hardcoded in App.tsx
No API or backend
Add:

API layer (REST or GraphQL) for courses, categories, users
Or mock API / JSON files for a frontend-only prototype
11. Loading & Error States
No loading skeletons or spinners
No error boundaries or 404 page
Add: Loading states for lists and detail pages, error boundaries, and a 404 route.

12. Modals & Dialogs
No sign-in modal, course preview, or confirmation dialogs
Add: Use existing Dialog components for login, course preview, and confirmations.

