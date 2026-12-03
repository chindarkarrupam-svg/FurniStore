# FurniStore Java Spring Boot + MySQL Backend

This folder contains the complete **Spring Boot 3 (Java 17+)** and **MySQL 8** backend designed for **Eclipse** and **MySQL Workbench**.

## 1. Set Up the Database in MySQL Workbench
1. Open **MySQL Workbench** and connect to your local MySQL server (`localhost:3306`).
2. Open `backend/database/schema_and_seed.sql` and execute the entire script.
   - This creates `furnistore_db`, all tables (`categories`, `products`, `users`, `orders`, `order_items`, `contact_messages`, `newsletter_subscribers`), and initial furniture catalog data.

## 2. Import & Run in Eclipse
1. In Eclipse, go to **File → Import → Maven → Existing Maven Projects**.
2. Select the `backend/` folder (`pom.xml`) and click **Finish**.
3. Set your MySQL credentials as environment variables in your Eclipse Run Configuration (or edit `src/main/resources/application.properties` locally without committing passwords):
   - `MYSQL_USER=root`
   - `MYSQL_PASSWORD=your_mysql_password`
   - Optional: `JWT_SECRET=your_random_32_char_secret`
4. Run `FurniStoreApplication.java` as a **Java Application** (or **Spring Boot App**).
5. The REST API starts on `http://localhost:8080`.

## 3. Connect the Local React Frontend to Spring Boot
When running locally on your machine, start the frontend with `VITE_API_TARGET=http://localhost:8080 npm run dev` (or `vite` directly) so `/api/*` requests proxy straight to your Eclipse Spring Boot server!
