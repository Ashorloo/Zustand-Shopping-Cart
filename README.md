# 🛒 React Ecommerce

A full-stack ecommerce project built with **React** and **Laravel API**.

> **Note:** The Laravel API was originally developed for a Nuxt.js project, so the SQL dump and Postman collection keep their original filenames.

## Tech Stack

- React
- React Router
- Zustand
- Tailwind CSS
- Laravel
- MySQL

## Project Structure

```text
.
├── Front/
├── LaravelApi/
├── nuxtjs_ecommerce.sql
├── nuxtjs_ecommerce.postman_collection.json
└── README.md
```

## Installation

### Frontend

```bash
cd Front
npm install
npm run dev
```

### Backend

```bash
cd LaravelApi
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

## Database

Import:

```text
nuxtjs_ecommerce.sql
```

## API Collection

Import:

```text
nuxtjs_ecommerce.postman_collection.json
```

into Postman to test the API endpoints.

## Notes

- Configure your database credentials in `.env`.
- `vendor` and `node_modules` are excluded from the repository.