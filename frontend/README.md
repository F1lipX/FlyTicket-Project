# FlyTicket - Flight Booking System

Final project for the Web Development course. A Full-Stack application that allows users to search and book flights, and administrators to manage flight schedules.

## 🛠 Technologies Used
- **Frontend:** React.js, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## 🔗 Repository Link
The complete source code (Frontend and Backend) can be found in the GitHub repository:
**https://github.com/F1lipX/FlyTicket-Project**

## 🔐 Admin Panel Credentials
To add or manage flights, log in to the admin panel at `http://localhost:3000/admin`:
- **Username:** admin
- **Password:** admin123

## 🚀 How to Run the Project Locally

**1. Database (MongoDB):**
- Ensure your local MongoDB server is running.
- Import the `.json` files from the `Database_Export` folder into a database named `flyticket` (collections: `cities`, `flights`, `tickets`, `admins`).

**2. Running the Backend:**
- Open a terminal and navigate to the `Backend` folder.
- Run `npm install` to install all required dependencies.
- Run `node server.js` to start the server. The backend API runs on port 5000.

**3. Running the Frontend:**
- Open a new terminal and navigate to the `frontend` folder.
- Run `npm install` to install all required dependencies.
- Run `npm start`.
- The application will automatically open in your default browser at `http://localhost:3000`.