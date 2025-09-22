Restaurant Order Project

A full-stack restaurant order management project using Laravel for the backend and React for the frontend.

Prerequisites: Before running the project, make sure you have Git, Node.js & npm, PHP (>=8.1), Composer, Xampp , MySQL and Laravel installed.

Setup Instructions: First, clone the repository:

Go to C drive and make a folder name as Restaurant Project. inside that,

git clone https://github.com/farhankhan-droid/Restaurant-Order-Project.git and navigate into it.

In the server folder, add a .env file (copy from C:\Restaurant Project\Restaurant-Order-Project\env), then run composer install to install dependencies. Run migrations using php artisan migrate (if it asks "Laravel does not exist on the mysql connection type, type yes). For a fresh start, you can run php artisan migrate:fresh.

Next, make sure the storage directory contains JSON files: place orders.json and restaurants.json inside C:\Restaurant Project\Restaurant-Order-Project\server\storage\app\. Then seed the database using php artisan db:seed --class=insertionseeder. Start the Laravel backend with php artisan serve (runs on port 8000).

For the frontend, open a new terminal, navigate to client/restaurantapp, run npm install to install dependencies, and start React using npm start (runs on port 3000).

Open the React frontend in your browser and refresh to see the application. Use two terminals simultaneously: one for React frontend and one for Laravel backend.

This project supports listing restaurants, filtering by amount range or hour range, viewing top 3 revenue restaurants, and viewing daily revenue, orders, and average order value