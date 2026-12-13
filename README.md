# Travlr Getaways - CS 465 Final Project

## Project Overview

Travlr Getaways is a full stack web application for a travel company. Customers can view available trips, and administrators can add and update trip information.

The application uses Express, Node.js, MongoDB, and Angular. The customer website is built with Express and Handlebars, while the admin side uses Angular.

## Architecture

In this project, I used two different ways to build the frontend. The customer website uses Express and Handlebars to display HTML pages. Express creates the pages on the server and sends them to the browser. JavaScript is also used to add functionality to the website.

For the admin side, I used Angular to build a single-page application (SPA). Angular updates parts of the page without reloading the whole website. I created separate components for things like trip listings and trip cards. This made the code easier to organize.

I used MongoDB because it is a NoSQL database and works well with JSON data. It stores information in documents instead of tables. This was a good choice for my project because the application works with trip information that is sent between the frontend and backend.

## Functionality

JSON and JavaScript are not the same thing. JavaScript is a programming language, while JSON is a format used to store and exchange data. In my project, the backend sends trip information to the frontend in JSON format. Angular uses this data to display the trips on the page. It also sends JSON data back to the backend when information is added or updated.

During the project, I made some changes to improve the code. For example, I separated the trip display into Angular components instead of putting everything in one place. I also used the TripDataService to handle API requests. This made the code easier to read and maintain.

Reusable components are helpful because I can use the same component in different places without writing the same code again. It also makes updates easier because I only need to change the component in one place.

## Testing

I tested the application by checking that the frontend, backend, API, and database worked together. I used Postman to test different API endpoints, including registration, login, getting trips, and updating trips.

Different HTTP methods are used for different actions. GET is used to retrieve information, POST is used to create information, and PUT is used to update existing information. Each endpoint has a specific purpose. For example, GET `/api/trips` returns the available trips, while PUT `/api/trips/:tripCode` updates a trip.

I also added JWT authentication to protect the admin functions. When a user logs in, the backend returns a token. The frontend stores this token and sends it with requests to protected endpoints. I tested protected POST and PUT requests with valid and invalid tokens. A valid token allowed access, while an invalid token returned an unauthorized response.

I also checked the login and logout functions in Angular. I made sure that the correct navigation links appeared depending on whether the user was logged in or not.

## Reflection

This course helped me understand how a full stack web application is built. I already had experience in software testing and quality assurance, but I wanted to learn more about the development side.

During this course, I gained experience with JavaScript, Node.js, Express, MongoDB, REST APIs, Angular, and JWT authentication. I learned how the frontend communicates with the backend and how information is stored in and retrieved from a database.

I also became more comfortable finding and fixing errors, testing API requests, and organizing code. Some parts of the project were challenging, but working through the problems helped me understand how the different parts of an application work together.

These skills will be useful for my future career in software development. My experience in QA has taught me how to test applications and find problems. This course helped me understand more about how applications are developed. I think having experience in both testing and development will help me become a stronger candidate for software engineering and automation positions.

## Repository

GitHub: https://github.com/Annaptrvna/cs465-fullstack
