# Recipe Discovery Application

## Overview

This application is an interactive recipe discovery tool built with the React library using TheMealDB public recipe API. It is designed as a single-page application where users can browse recipe categories, explore individual meals, view detailed recipe information, and manage a persistent list of favorite recipes.

## Homepage

The homepage displays a collection of recipe categories retrieved from TheMealDB API. Each category is presented as a navigable element that directs the user to a page dedicated to recipes belonging to that category displaying recipes in card format (title, image).

## Category Pages

Each category page has a list of recipe cards with a title and image which are clickable and direct the user to the details page for that recipe.

![Category Page for Beef](./src/assets/localhost_5173_category_Beef.png)

## Recipe Detail Page

The recipe detail page presents comprehensive information about a selected dish, including ingredients, preparation instructions, and an image of the meal. The page includes a button that allows the user to add or remove the recipe from their list of favorites. The button’s label adjusts dynamically depending on whether the recipe is already marked as a favorite. A “Previous” button is included to return the user to the prior page.

![Recipe page for Asado meal](./src/assets/localhost_5173_category_Beef%20(1).png)

## Favorites Management

Favorite recipes are stored persistently using the browser’s localStorage. This ensures that the user’s favorite recipe list remains the same even after page refreshes or navigation. The favorites page displays all saved recipes in a card layout similar to the category pages. Each card is interactive and directs the user to the recipe’s detail page.

## Navigation Bar

The navigation bar offers quick access to key parts of the application. It includes a Home button that redirects users to the homepage and a Favorites button that leads to the favorites page. The navbar also includes a search bar that allows users to search for recipes by keyword. When a match is found, the application displays a recipe card that links to its detail page.

## Search Functionality

The built-in search bar enables the user to type in keywords related to recipe titles. If a matching recipe is found, a corresponding recipe card is shown. Clicking the card takes the user directly to the detailed recipe page, making search interactions efficient and seamless.

## Design Feature: Context for Favorite Recipes

The application uses React's Context API to manage the list of favorite recipes globally. This design choice allows the favorites data to be easily accessed and updated from multiple components without needing to pass props through the component tree. By centralizing the state in a dedicated context, any component can add or remove recipes from the favorites list efficiently, ensuring consistency and reducing repetitive code.

A key challenge during implementation was determining what specific data needed to be stored in localStorage to persist favorite recipes. After some struggle, the solution was to store only the recipe IDs, title, and image url, rather than full recipe objects. This kept storage lightweight and allowed the application to fetch the most up-to-date recipe details when needed, while still maintaining a persistent favorites list.

## Installing and Running the Application

To install and run this project locally, begin by ensuring you have Node.js and npm installed on your system. Once the project files are downloaded or cloned, open a terminal in the project directory and run `npm i` to install all required dependencies. After the installation is complete, start the development server using `npm run dev` and navigate to `localhost:5173` in your browser.