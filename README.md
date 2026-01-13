# 🔗 URL Shortener with Authentication (Node.js)

A full-stack URL Shortener application built using **Node.js, Express, MongoDB, EJS**, and **stateful authentication using sessions**.

Users can:
- Register & Login
- Create short URLs
- View their own URLs
- Redirect short URLs to original links
- Logout securely

---

## 🚀 Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** EJS, CSS
- **Database:** MongoDB (Mongoose)
- **Authentication:** Express-session (Stateful Auth)
- **URL Generator:** nanoid

---

## 📂 Project Structure



URL_SHORTNER_2/
│
├── controller/
│ ├── user.js
│ └── url.js
│
├── db/
│ ├── connect.js
│ └── session.js
│
├── middleware/
│ └── isAuth.js
│
├── model/
│ ├── user.js
│ └── url.js
│
├── routes/
│ ├── routes.pages.js
│ ├── routes.user.js
│ └── routes.url.js
│
├── views/
│ ├── login.ejs
│ ├── register.ejs
│ ├── dashboard.ejs
│ └── style.css
│
├── .env
├── index.js
├── package.json
└── README.md


---

## 🔐 Authentication Flow (Stateful)

- Login creates a session using `express-session`
- Session ID stored in browser cookies
- Protected routes use `isAuth` middleware
- Logout destroys session

---

## ⚙️ Environment Variables

Create a `.env` file in root:



PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/url_shortner
SESSION_SECRET=your_secret_key
BASE_URL=http://localhost:4000


---

## 📦 Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/url-shortener-node.git
cd url-shortener-node

2️⃣ Install Dependencies
npm install

3️⃣ Start MongoDB

Make sure MongoDB is running locally.

4️⃣ Run the Server
npm start


Server will run on:

http://localhost:4000

🧪 How to Test
🔹 Register
GET  /register
POST /api/auth/register

🔹 Login
GET  /
POST /api/auth/login

🔹 Create Short URL
POST /url/shorten

🔹 Redirect
GET /:shortCode

🎨 UI Features

Centered card-based layout

Clean background

Error messages shown on same page

No unwanted page redirects

❗ Notes

Passwords are currently stored in plain text (for learning purpose).

In production, always hash passwords using bcrypt.

Sessions are in-memory (can be extended using MongoStore).

🧑‍💻 Author

Ayush Soni
Learning Full Stack Development 🚀

⭐ Future Improvements

Password hashing

URL click analytics

Session store in MongoDB

Responsive UI

Rate limiting

📜 License

This project is for learning purposes.


---

