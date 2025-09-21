# User Management Dashboard

## Overview
This is a React-based User Management Dashboard application that allows users to view, add, edit, and delete user details using a mock backend API (JSONPlaceholder). It includes features such as pagination, filtering, searching, sorting, and responsive design.

## Features
- Display user list with ID, First Name, Last Name, Email, and Department.
- Add new users and edit existing users with client-side validation.
- Delete users with confirmation.
- Pagination with options for 10, 25, 50, and 100 users per page.
- Filter popup to filter users by first name, last name, email, and department.
- Search across multiple fields.
- Sort by columns.
- Responsive UI design.
- Error handling for API requests.

## Setup and Run Instructions

1. Ensure you have Node.js and npm installed on your system.

2. Clone the repository:
   ```
   git clone <repository-url>
   cd user-management-dashboard
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000` to use the application.

## Assumptions
- The backend API is a mock API (JSONPlaceholder) which simulates add, edit, and delete operations but does not persist changes.
- Department data is derived from the `company.name` field in the API response.
- User's first and last names are parsed from the `name` field in the API response.

## Challenges Faced
- JSONPlaceholder API does not persist changes, so local state management was necessary to reflect add/edit/delete operations.
- Parsing user names and departments from the API data required assumptions and mapping.
- Implementing a clean and responsive UI with modular React components while handling multiple features like filtering, sorting, and pagination.

## Improvements for Future
- Integrate with a real backend API with persistent data storage.
- Add user authentication and authorization.
- Enhance UI/UX with better styling and animations.
- Add unit and integration tests.
- Implement infinite scrolling as an alternative to pagination.
- Improve accessibility features.

## License
This project is open source and available under the MIT License.
