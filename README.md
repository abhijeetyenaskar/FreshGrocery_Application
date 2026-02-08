# FreshGrocery – Multi-Seller Grocery Web Application

![Java](https://img.shields.io/badge/Java-21-blue)
![Spring Boot](https://img.shields.io/badge/SpringBoot-3.4-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-brightgreen)
![JWT](https://img.shields.io/badge/Auth-JWT-red)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Utility--First-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## About FreshGrocery

**FreshGrocery** is a full-stack **multi-seller grocery web application** where multiple sellers (vendors) and users (customers) interact on a single platform.

Users can browse grocery products from different sellers, add them to a single cart, and place orders.  
Each seller manages their own products and processes only their respective orders.

The system currently follows a **Cash on Delivery (COD)** payment approach with **manual seller-driven order status updates**.

---

## Key Features

- Multi-seller (multi-vendor) grocery marketplace
- Role-based access (User & Seller)
- JWT-secured authentication & authorization
- Seller-specific product and order management
- Multi-seller cart & checkout
- COD-based order flow
- Clean, modern UI with animations
- RESTful backend architecture
- Scalable MongoDB data model

---

## Tech Stack

### Frontend

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Query

### Backend

- Java 21
- Spring Boot 3.4
- Spring Security
- JWT Authentication

### Database

- MongoDB (Atlas / Local)

### DevOps & Tools

- Docker & Docker Compose
- Maven
- NPM
- Git
- Postman

---

## User Roles

### User (Customer)

- Browse products from multiple sellers
- Add products to cart
- Place multi-seller orders
- Track order and delivery status
- Cancel seller-specific orders (before processing)

### Seller (Vendor)

- Add & manage products
- View only their seller-specific orders
- Update order statuses manually
- Mark payments as collected (COD)

---

## Demo Credentials

> Auto-created on first application startup

1. **USER**
   - email : `userOne@gmail.com` & password : `user@123` |
   - email : `userTwo@gmail.com` & password : `user@123` |
2. **SELLER**
   - email : `sellerone@gmail.com` & password : `seller@123` |
   - email : `sellertwo@gmail.com` & password : `seller@123` |

- **Important** : If you want to use **Forget Password** feature then I suggest, you use your actual gmail handle.

## Auto Data Seeding

On first startup, the backend automatically creates:

- Default users and sellers
- Sample products across multiple sellers

Implemented using `CommandLineRunner`:

```java
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepo, ProductRepository productRepo) {
        return args -> {
            seedUsers();
            seedSellers();
            seedSellerProducts();
        };
    }
}
```

## Setup Instructions

### 1. Local Setup (Without Docker):

#### 1.1. Clone the Repository

```bash
    git clone https://github.com/abhijeetyenaskar/FreshGrocery_Application.git
    cd FreshGrocery_Application
```

#### 1.2. Open Command Prompt and switch into **backend** Folder

```bash
    cd backend
```

##### 1.2.1. Add maven dependency into pom.xml file

```xml
    <dependency>
    <groupId>io.github.cdimascio</groupId>
    <artifactId>dotenv-java</artifactId>
    <version>3.0.0</version>
    </dependency>
```

##### 1.2.2. Configure Environment Variables for Spring Boot Application

- You'll find an **.env.example** in the backend folder in project root folder. Rename it to **.env** :

```bash
    cp .env.example .env
```

- Then fill the credential required in **.env** file.

##### 1.2.3. If **.env** does not load automatically, add this to main():

```java
        Dotenv dotenv = Dotenv.load();
        // MONGODB_ATLAS_URI CONFIGURATION
		System.setProperty("MONGO_URI", dotenv.get("MONGO_URI"));
        // CLOUDINARY CONFIGURATION
		System.setProperty("CLOUDINARY_URL", dotenv.get("CLOUDINARY_URL"));
		// MAIL CONFIGURATION
        System.setProperty("MAIL_HOST", dotenv.get("MAIL_HOST"));
		System.setProperty("MAIL_PORT", dotenv.get("MAIL_PORT"));
		System.setProperty("MAIL_USERNAME", dotenv.get("MAIL_USERNAME"));
		System.setProperty("MAIL_PASSWORD", dotenv.get("MAIL_PASSWORD"));
```

##### 1.2.4. Run the Application

- mvn clean install
- mvn spring-boot:run

#### 1.3. Frontend Setup

```bash
    cd freshgrocery-front
    npm install
    npm run dev
```

- Application started at http://localhost:3000/

### 2. Docker Setup (CLI)

#### 2.1. Clone the Repository

```bash
    git clone https://github.com/abhijeetyenaskar/FreshGrocery_Application.git
    cd FreshGrocery_Application
```

#### 2.2. Please switch into **Backend** folder and configure **Environment Variables** (.env file) for Spring Boot Backend Image

- You'll find an **.env.example** in the backend folder in project root folder. Rename it to **.env** :

```bash
    cp .env.example .env
```

- Then fill the credential required in **.env** file.

#### 2.3. Create **Network Bridge** in Docker Daemon in terminal from current folder.

```bash
    docker network create freshgrocery-network
```

#### 2.4. Create and Run **FreshGroceryBackendApplication** Container from terminal in current folder.

```bash
    docker run -d --name FreshGroceryBackendApplication --env-file ./backend/.env --network freshgrocery-network -p 8082:8082  abhijitdevopshub/freshgrocery-backend:1.0.0
```

```bash
    docker run -d --name FreshGroceryFrontendApplication --network freshgrocery-network -p 3000:80  abhijitdevopshub/freshgrocery-frontend:1.0.0
```

- App runs at: http://localhost:3000/

### 3. Docker Compose Setup

#### 3.1. Please switch into **Backend** folder and configure **Environment Variables** (.env file) for Spring Boot Backend Image

- You'll find an **.env.example** in the backend folder in project root folder. Rename it to **.env** :

```bash
    cp .env.example .env
```

- Then fill the credential required in **.env** file.

#### 3.4. Run docker-compose.yml file from **root directory** folder Terminal:

```bash
    cd ..
    docker compose up -d
```

#### 3.5. Stop docker-compose.yml file in **root directory** terminal using:

```bash
    docker compose down
```

- Runs application at http://localhost:3000/

## How the Application Works (Short Version)

- User browses products from multiple sellers
- Cart groups items by sellerId
- Single checkout creates
- One master order
- Multiple seller-specific orders
- Seller processes orders independently
- COD payment collected at delivery
- Order auto-completes when all seller orders are delivered

## Project Structure

    FreshGrocery_Application/
    ├── backend
    | ├── src/
    | │ ├── main/
    | │ │ ├── java/com/grocery/backend/
    | │ │ │ ├── advices/
    | │ │ │ ├── configuration/
    | │ │ │ ├── controllers/
    | │ │ │ ├── customfnctionals/
    | │ │ │ ├── dtos/
    | │ │ │ ├── enums/
    | │ │ │ ├── methodreferences/
    | │ │ │ ├── models/
    | │ │ │ ├── records/
    | │ │ │ ├── repositories/
    | │ │ │ └── services/
    | │ │ │ └── utilities/
    | │ │ ├── resources/
    | │ │ │ ├── static/
    | │ │ │ ├── templates/
    | │ │ │ └── application.properties
    | ├── .dockerignore
    | ├── .env.example
    | ├── docker-compose.yml
    | ├── Dockerfile
    | └── pom.xml
    ├── freshgrocery-front
    │ ├── public/
    | ├── src/
    | ├── .dockerignore
    | ├── .gitignore
    | ├── Dockerfile
    | ├── eslint.config.js
    | ├── index.html
    | ├── package-lock.json
    | ├── package.json
    | ├── README.md
    | ├── tailwind.config.js
    | └── vite.config.js
    ├── .gitignore
    ├── README.md
    └── LICENSE

## Payment Flow (Current Implementation – COD)

### 1. Cart Creation

- User adds products from multiple sellers
- Cart items are grouped internally by sellerId

### 2. Order Placement

- User selects Cash on Delivery (COD)
- Backend creates:
  - One Master Order
  - Multiple SellerOrders (one per seller)
  - Initial payment status: **PENDING**

### 3. Order Confirmation

- Order is confirmed immediately
- No online payment gateway is triggered
- Transactions remain PENDING

### 4. Seller Order Processing

- Sellers view only their orders
- Seller manually updates order status:
  - `PROCESSING`
  - `SHIPPED`
  - `DELIVERED`

### 5. Payment Collection

- Seller collects cash upon delivery
- Seller marks order as **DELIVERED**
- Payment status → **PAID**
- Transaction status → **SUCCESS**
- Master order auto-updates when all seller orders are delivered

### 6. Security Notes

- JWT-based authentication for all APIs
- Seller-wise data isolation
- No sensitive payment data stored
- Transaction idempotency enforced

### 7. Planned Improvements

- Online payment gateway integration (UPI / Card)
- Automated payment verification
- Admin role & commission system
- Seller analytics dashboard

## Key Notes

- No online payment processing is implemented in the current version.
- Payment confirmation depends on successful delivery.
- Manual seller updates provide flexibility and control.
- The system is designed to support future online payment integration.

## Planned Improvements

- Integration with online payment gateways (UPI / Card)
- Automated payment verification

## License

-This project is licensed under the MIT License — you are free to use, modify, and distribute it.

- MIT License
- Copyright (c) 2025 Abhijit Yenaskar
- Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
  - The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
  - THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Author

- Developed by : Abhijeet Yenaskar
- 📧 abhijityenaskar26@gmail.com
- 🌐 https://github.com/abhijeetyenaskar
- If you like this project, please Drop ⭐ it on Github!!
