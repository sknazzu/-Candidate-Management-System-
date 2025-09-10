**Candidate Management System**

A full-stack web application built with Spring Boot (Backend) and React (Frontend) to manage candidates' details efficiently.
This project demonstrates CRUD operations (Create, Read, Update, Delete) with database integration.
--------------------------------------------------------

**Features**
---------------
1) Add new candidates with details (Name, Email, Phone, Status, Resume Link)
2) Update candidate information
3) Delete candidate records
4) View all candidates in a table format
5)REST API with proper error handling


** Project Screenshots**
--------------------



Frontend – **Candidate List Page**

<img width="1907" height="953" alt="image" src="https://github.com/user-attachments/assets/78490de3-1c12-4555-82bc-a3299d0dfcee" />


Frontend – **Add Candidate Form**

<img width="820" height="676" alt="image" src="https://github.com/user-attachments/assets/8880689c-c165-4d94-9be2-f065c4394cbf" />


Postman API Testing (CRUD)

GET-
<img width="1373" height="835" alt="image" src="https://github.com/user-attachments/assets/c127baed-6ec4-4584-9c0c-f5d805d18c15" />

POST
<img width="1368" height="780" alt="image" src="https://github.com/user-attachments/assets/6eb60f86-68b0-49e5-ab74-81004395f241" />

PUT
<img width="1370" height="728" alt="image" src="https://github.com/user-attachments/assets/d95559a7-8d83-4e61-911e-2e8d6e008767" />

DELETE
<img width="1382" height="683" alt="image" src="https://github.com/user-attachments/assets/1de90a6e-ef6f-4c40-8384-92f52a1f1052" />

Database – MySQL Table
<img width="1654" height="544" alt="image" src="https://github.com/user-attachments/assets/8036552b-6524-4cde-8091-9eebd1224ec5" />



 **Project Structure**
-------------------------
Candidate-Management-System/
├── backend/                # Spring Boot backend
│   ├── src/
│   ├── pom.xml
│   └── ...
├── frontend/               # React frontend
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md


 **Technology Stack**
 ------------------

=> **Backend**: Java, Spring Boot, Spring Data JPA, MySQL
=>**Frontend**: React.js, Axios, Bootstrap/Tailwind (if used)
=>**Tools**: Postman, Git, GitHub

 **Setup Instructions**
-------------------------
🔹 **Backend (Spring Boot)**

1) Navigate to backend folder

    cd backend


2) Update **application.properties** with your MySQL username & password

      spring.datasource.url=jdbc:mysql://localhost:3306/candidatemanagementsystem
      spring.datasource.username=root
      spring.datasource.password=root


3) Run the Spring Boot app

  mvn spring-boot:run


API will be available at: http://localhost:8080/api/candidates


=> ** Frontend (React)**
------------------------

1)Navigate to frontend folder

    cd frontend


2)Install dependencies

    npm install


3)Run the React app

    npm start


Frontend will be available at: http://localhost:3000

 
 =>**API Overview**
 ------------------------
**Method**	       **Endpoint**               **Description**
POST	            /api/candidates	            Create candidate
GET	              /api/candidates/{id}	      Get candidate by ID
GET	              /api/candidates	            Get all candidates
PUT	              /api/candidates/{id}	      Update candidate
DELETE	          /api/candidates/{id}	      Delete candidate



=> **Contribution & Commit Guidelines**

Commit frequently with clear messages:

1) feat: Add API to create candidate

2) fix: Correct phone number validation

->Push changes daily to GitHub (acts as a backup).

->Keep frontend & backend code organized in separate folders.


 **Coding Standards**
 ----------------------------
1)Naming Conventions:

    -> Java → getCandidateById
    
    -> JavaScript → handleDeleteCandidate

2) Comments: Add meaningful comments for complex logic

 3) Formatting: Follow consistent indentation & code style

