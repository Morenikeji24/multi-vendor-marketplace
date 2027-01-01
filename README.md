## Overview

**Multi-Vendor Marketplace API** is a RESTful backend application designed to power an online marketplace where multiple sellers can list and manage their products while buyers can browse listings, manage shopping carts, and purchase products from different sellers through a single checkout.

Unlike a traditional single-vendor e-commerce system, the marketplace supports multiple independent sellers operating within one platform. A buyer can add products from different sellers to their cart and complete one checkout. The system organizes the resulting purchase into a parent order and separate seller-specific orders, allowing each seller to manage their portion of the transaction independently.

The API is built with **Node.js, Express, PostgreSQL, and Prisma ORM**, following a simple layered architecture that separates routes, controllers, services, and database operations.

The project aims to provide a structured and maintainable foundation for a multi-vendor marketplace, with an emphasis on secure authentication, seller management, product listings, order processing, and reliable transaction handling.
