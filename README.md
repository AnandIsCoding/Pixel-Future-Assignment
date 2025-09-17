<small>



# Pixel WorkOrders Next.js Project

A simple work order management system built with **Next.js (App Router) + TypeScript**, **TailwindCSS**, **NextAuth**, and **Prisma + SQLite**.  

This README summarizes the features I implemented in this project.

---

## Features Implemented

### 1. Orders List (`/orders`)
- **Server-side pagination**: 10 orders per page.
- **Search**: text search across title and description.
- **Filters**: by status (`OPEN`, `IN_PROGRESS`, `DONE`) and priority (`LOW`, `MED`, `HIGH`).
- **Sorting**: newest orders first.

![Orders List](/public/list.png)

### 2. Create New Order (`/orders/new`)
- Form to create new orders.
- Server-side **validation using Zod**.
- Automatically assigns `createdById` from the logged-in session.
- Default status is `OPEN`.
- After creation, the order list revalidates automatically.

![Create Order](/public/new_order.png)

### 3. Order Detail & Editing (`/orders/[id]`)
- Fetch individual orders with server-side access control.
- Displays detailed order information: title, description, priority, status, createdBy, assignedTo.
- **Inline editing**:
  - Edit title, description, priority, status, and assignedTo (depending on role).
  - Changes are saved to the database with a **Save button**.
  - Shows loading and error states.
- **Role-based editing**:
  - Users: can edit title, description, priority.
  - Managers: can also edit status and assignedTo.

![Order Detail](/public/details.png)


### 4 Edit Details
![Edit Detail](/public/edit.png)



---

## Technologies Used
- **Next.js 15+** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Prisma ORM + SQLite**
- **NextAuth** (Credentials + JWT)
- **Zod** for server-side validation

---

## Running the Project Locally
```bash
# Install dependencies
npm install

# Run Prisma migrations
npx prisma migrate dev --name init

# Seed the database (manager user email)
npx prisma db seed

# Start the development server
npm run dev

```

## Anand Jha ✨✨

</small>