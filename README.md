# JKJM Hardware Product Management System

A web-based product inventory management system for **JKJM Hardware and Construction Supply**, developed as a database application project. The system allows users to manage hardware products through a React frontend, a Node.js and Express API, and a Supabase PostgreSQL database.

The application provides essential CRUD (Create, Read, Update, Delete) operations, product searching, category selection, inventory monitoring, and product information viewing.

**Live Application:** https://jkjm-hardware-product-crud.vercel.app/

**GitHub Repository:** https://github.com/sup3rwan/jkjm-hardware-product-crud

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Objectives](#objectives)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Project Structure](#project-structure)
7. [Database](#database)
8. [Getting Started](#getting-started)
9. [Environment Configuration](#environment-configuration)
10. [Running the Application](#running-the-application)
11. [API Overview](#api-overview)
12. [CRUD Operations](#crud-operations)
13. [Deployment](#deployment)
14. [Security](#security)
15. [Troubleshooting](#troubleshooting)
16. [Developers](#developers)

---

## Project Overview

The JKJM Hardware Product Management System is designed to simplify the management of product information and inventory records.

The application focuses on the `product` table as its major database table. It provides a centralized interface where users can view product records, search for specific products, add new products, update existing information, and delete records.

The system uses React for the user interface, Node.js and Express for backend API services, and Supabase PostgreSQL for database storage. It is deployed through Vercel to make the application accessible online.

## Objectives

The main objectives of this project are:

- To develop a functional web application using React and Node.js/Express.
- To implement complete CRUD operations for the product table.
- To connect the application to a Supabase PostgreSQL database.
- To provide a product search and inventory management interface.
- To display product information in an organized and user-friendly layout.
- To deploy the application online using Vercel.
- To demonstrate the practical implementation of relational database concepts in a web application.

## Features

### Dashboard
- Displays an overview of product inventory.
- Shows product-related statistics.
- Provides quick access to product management functions.

### Product Management
- View the list of available products.
- Add new product records.
- Edit existing product information.
- View individual product details.
- Delete product records.

### Product Search
- Search for products using their names.
- Filter the displayed product list based on the search input.

### Product Categories
- Select a category when adding or editing a product.
- Retrieve category information from the database.
- Organize products according to their assigned categories.

### Inventory Information
- Display product prices.
- Display available stock quantities.
- Display product status.
- View product descriptions and image information.

### Responsive Interface
- Horizontal navigation layout.
- Clean dashboard design.
- Responsive styling for different screen sizes.
- Yellow and cream visual theme based on the JKJM Hardware design reference.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application functionality |
| CSS3 | Layout and styling |
| Node.js | Backend runtime |
| Express.js | Backend API framework |
| Axios | HTTP requests between frontend and backend |
| Supabase | Database platform |
| PostgreSQL | Relational database |
| Git | Version control |
| GitHub | Source code repository |
| Vercel | Application hosting and deployment |

---

## System Architecture

The application follows a client-server architecture.

```text
              USER
                |
                v
       REACT FRONTEND
          (Vite)
                |
                | HTTP Requests
                v
       NODE.JS / EXPRESS
           BACKEND API
                |
                | Database Requests
                v
       SUPABASE DATABASE
          (PostgreSQL)
                |
                v
          PRODUCT DATA
```

### How the System Works

1. The user opens the web application.
2. The React frontend displays the dashboard and product inventory.
3. When the user performs an action, the frontend sends an HTTP request using Axios.
4. The Express backend receives and processes the request.
5. The backend communicates with the Supabase PostgreSQL database.
6. The database returns the requested result or confirms the operation.
7. The frontend updates the displayed information.

---

## Project Structure

The project is organized into frontend and backend components.

```text
jkjm_hardware_system_crud/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── node_modules/
│
├── server.js
├── package.json
├── package-lock.json
├── vercel.json
├── .env
└── .gitignore
```

**Note:** The `.env` file contains private configuration values and must not be uploaded to GitHub.

### Main Files

| File | Description |
|---|---|
| `client/src/App.jsx` | Main React application and product management interface |
| `client/src/App.css` | Application styles and responsive layout |
| `client/src/main.jsx` | React application entry point |
| `server.js` | Express backend and API configuration |
| `package.json` | Backend dependencies and scripts |
| `client/package.json` | Frontend dependencies and scripts |
| `vercel.json` | Vercel deployment configuration |
| `.env` | Local environment variables |

---

## Database

The application uses **Supabase**, which provides a PostgreSQL relational database.

### Main Table: `product`

The `product` table stores the product records managed by the application.

| Field | Description |
|---|---|
| `product_id` | Unique product identifier |
| `category_id` | Reference to the product category |
| `product_name` | Name of the product |
| `product_description` | Product description |
| `unit_price` | Price per unit |
| `stock_quantity` | Available stock quantity |
| `product_image` | Product image information |
| `product_status` | Current product status |

### Related Table: `product_category`

The `product_category` table stores the available product categories.

The `category_id` field connects the product table to the category table, allowing each product to be associated with its corresponding category.

### Available Categories

The application currently retrieves these categories from the database:

- Construction Materials
- Electrical Supplies
- Painting Supplies
- Plumbing Supplies

**Database relationship:**

```text
PRODUCT_CATEGORY
      |
      | 1
      |
      |------< MANY
               |
             PRODUCT
```

A category can be associated with multiple products, while each product belongs to its assigned category.

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- Git
- A Supabase account
- A code editor such as Visual Studio Code

### 1. Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/sup3rwan/jkjm-hardware-product-crud.git
```

Navigate to the project directory:

```bash
cd jkjm-hardware-product-crud
```

### 2. Install Backend Dependencies

From the project root directory:

```bash
npm install
```

### 3. Install Frontend Dependencies

Navigate to the client directory:

```bash
cd client
npm install
```

Return to the project root when needed:

```bash
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your own Supabase project configuration:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=5000
```

Replace the placeholder values with the correct credentials from your Supabase project.

**Important:** Never publish your actual service-role key, database password, or other private credentials.

---

## Running the Application

The frontend and backend run in separate terminal windows during local development.

### Start the Backend

Open the first terminal:

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

You can test the backend by opening:

```text
http://localhost:5000
```

Expected response:

```json
{
  "message": "JKJM Hardware Product API is running!"
}
```

### Start the Frontend

Open a second terminal:

```bash
cd client
npm run dev
```

Open the local development address provided by Vite, usually:

```text
http://localhost:5173
```

The frontend communicates with the backend API during development.

---

## API Overview

The Express backend provides API endpoints for retrieving and managing product and category information.

The application uses the following resource paths:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Retrieve product records |
| GET | `/api/categories` | Retrieve product categories |
| POST | `/api/products` | Create a product record |
| PUT | `/api/products/:id` | Update a product record |
| DELETE | `/api/products/:id` | Delete a product record |

**Note:** Confirm the exact route paths and supported methods in `server.js` before treating this table as the final API specification.

### HTTP Methods

- **GET** – Retrieves information from the database.
- **POST** – Adds a new product record.
- **PUT** – Updates an existing product record.
- **DELETE** – Removes a product record.

---

## CRUD Operations

The application implements the four fundamental database operations.

### Create
Users can add a new product by providing its category, name, description, unit price, stock quantity, image information, and status.

### Read
Users can view the product inventory, search for products, and open individual product details.

### Update
Users can edit existing product information, including its category, price, quantity, description, and status.

### Delete
Users can delete product records that are no longer needed.

---

## Deployment

The application is deployed using **Vercel** and connected to the GitHub repository.

### GitHub

The GitHub repository stores the project's source code and tracks code changes.

Repository:

https://github.com/sup3rwan/jkjm-hardware-product-crud

### Vercel

Vercel hosts the deployed web application and backend functions according to the project's deployment configuration.

Live application:

https://jkjm-hardware-product-crud.vercel.app/

### Supabase

Supabase stores the application's PostgreSQL database and product records.

The backend connects to Supabase using environment variables configured in the Vercel project.

### Updating the Deployed Application

After making changes to the source code:

```bash
git add .
git commit -m "Update JKJM Hardware application"
git push origin main
```

If the GitHub repository is connected to Vercel and automatic deployments are enabled, pushing changes to the production branch triggers a new deployment.

**Important:** Do not commit `.env` or any private credentials.

---

## Security

The following security practices should be observed:

- Keep Supabase service-role credentials private.
- Store sensitive configuration values in environment variables.
- Do not upload `.env` files to GitHub.
- Do not expose database credentials in frontend code.
- Perform database operations through the backend API.
- Keep the GitHub repository free from passwords and private keys.
- Configure production environment variables securely in Vercel.

---

## Troubleshooting

### 1. Backend Cannot Connect

Check whether the backend server is running:

```bash
npm run dev
```

Verify that the `.env` file contains the correct Supabase project URL and service-role key.

### 2. Frontend Cannot Connect to Backend

Check whether the backend is running at:

```text
http://localhost:5000
```

Verify the API base URL configured in `App.jsx`.

### 3. Product List Is Empty

Check the following:

- Confirm that the `product` table contains records.
- Verify the Supabase project connection.
- Check the backend terminal for API errors.
- Confirm that the database permissions and backend credentials are configured correctly.

### 4. Categories Are Not Displayed

Check whether the `product_category` table contains the category records and whether the `/api/categories` endpoint returns the expected results.

### 5. Vercel Deployment Fails

Check:

- Vercel deployment logs.
- Environment variables.
- Supabase project URL.
- Build and runtime configuration.
- GitHub production branch connection.

---

## Developers

**Project:** JKJM Hardware Product Management System

**Organization / Business:** JKJM Hardware and Construction Supply

**Repository:** [sup3rwan/jkjm-hardware-product-crud](https://github.com/sup3rwan/jkjm-hardware-product-crud)

**Live Application:** [jkjm-hardware-product-crud.vercel.app](https://jkjm-hardware-product-crud.vercel.app/)

---

## Academic Project

This application was developed as part of an academic database project to demonstrate the practical implementation of a relational database-backed web application using React, Node.js, Express, and Supabase PostgreSQL.

The project demonstrates database connectivity, product record management, CRUD functionality, frontend and backend integration, and cloud deployment.

**JKJM Hardware Product Management System — Making Product Inventory Management Easier.**
