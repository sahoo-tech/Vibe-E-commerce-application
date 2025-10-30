🛒 Vibe Commerce - E-Commerce Shopping Cart
A modern full-stack e-commerce application built with React.js, Node.js, Express, and MongoDB.

✨ Features

* 🛍️ Browse products with search and filter
* 🛒 Add/remove items from cart
* 💳 Mock checkout process
* 📦 View order history
* 🎨 Beautiful animations and responsive design
* 💾 MongoDB database integration


🛠️ Tech Stack
Frontend: React.js, Zustand, Framer Motion, Axios
Backend: Node.js, Express.js, MongoDB, Mongoose

🚀 Quick Start
Prerequisites

* Node.js (v14+)
* MongoDB (local or Atlas)
* npm

Installation
1. Clone the repository
bashDownloadCopy codegit clone https://github.com/yourusername/vibe-commerce.git
cd vibe-commerce
2. Setup Backend
bashDownloadCopy codecd backend
npm install

# Create .env file
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development" > .env

# Start backend
npm run dev
3. Setup Frontend (in a new terminal)
bashDownloadCopy codecd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start frontend
npm start
4. Access the app

* Frontend: http://localhost:3000
* Backend: http://localhost:5000


📁 Project Structure
vibe-commerce/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── config/          # Database config
│   └── server.js        # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Page components
    │   ├── services/    # API calls
    │   └── store/       # State management
    └── package.json


🔌 API Endpoints
MethodEndpointDescriptionGET/api/productsGet all productsGET/api/cartGet cart itemsPOST/api/cartAdd item to cartPUT/api/cart/:idUpdate cart itemDELETE/api/cart/:idRemove from cartPOST/api/checkoutProcess checkoutGET/api/checkout/ordersGet order history

💻 Usage

1. Browse Products - View and search products on the homepage
2. Add to Cart - Click "Add to Cart" on any product
3. Manage Cart - Update quantities or remove items
4. Checkout - Fill in details and place order
5. View Orders - Check order history in Orders page


🔧 Environment Variables
Backend (.env)
envDownloadCopy codePORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
Frontend (.env)
envDownloadCopy codeREACT_APP_API_URL=http://localhost:5000/api

🐛 Troubleshooting
MongoDB Connection Error:

* Ensure MongoDB is running: mongod
* Check connection string in .env

Port Already in Use:
bashDownloadCopy code# Find and kill process
lsof -i :5000
kill -9 <PID>
Module Not Found:
bashDownloadCopy coderm -rf node_modules package-lock.json
npm install

📝 Scripts
Backend:
bashDownloadCopy codenpm start       # Start server
npm run dev     # Start with nodemon
Frontend:
bashDownloadCopy codenpm start       # Start development server
npm run build   # Build for production
npm test        # Run tests

🚢 Deployment
Backend: Deploy to Heroku, Railway, or DigitalOcean
Frontend: Deploy to Vercel, Netlify, or GitHub Pages
Update environment variables with production URLs.

🤝 Contributing

1. Fork the repository
2. Create your feature branch (git checkout -b feature/AmazingFeature)
3. Commit changes (git commit -m 'Add AmazingFeature')
4. Push to branch (git push origin feature/AmazingFeature)
5. Open a Pull Request


📄 License
MIT License - see LICENSE file for details

👨‍💻 Author
Built with ❤️ for Vibe Commerce

⭐ Show Your Support
Give a ⭐️ if you like this project!

Happy Shopping! 🛍️
