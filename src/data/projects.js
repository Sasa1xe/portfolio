// ============================================================
//  ADD / EDIT PROJECTS HERE — the whole section updates itself.
//  Filter chips, counts and search are generated from this list.
// ============================================================
// status: "completed" | "in-progress"

export const projects = [
  {
    id: "blog-api-project",
    name: "Blog API",
    status: "completed",
    repoUrl: "https://github.com/Sasa1xe/Blog-API-Project",
    problem:
      "A blogging app needs a secure backend to manage users, posts, comments and likes. This API handles registration, login and protected content without relying on auth libraries.",
    technologies: [
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Bcrypt",
      "Multer",
    ],
    features: [
      "Custom session authentication (sessions table + httpOnly cookie, 7-day expiry)",
      "Password hashing with Bcrypt",
      "Create posts with optional image upload (Multer)",
      "Comments and one-like-per-user-per-post system",
      "Relational schema with Drizzle ORM migrations (users, sessions, posts, comments, likes)",
      "Request validation with Zod",
    ],
  },
  {
    id: "e-commerce-final",
    name: "E-Commerce API",
    status: "completed",
    repoUrl: "https://github.com/Sasa1xe/e-Commerce-final",
    problem:
      "An online store needs one backend for two kinds of users: merchants who manage products, and customers who shop. This API gives each role only the actions it is allowed to do.",
    technologies: [
      "Node.js",
      "Express 5",
      "JWT",
      "Zod",
      "Bcrypt",
      "JSON file storage",
    ],
    features: [
      "Register and login with JWT stored in an httpOnly cookie",
      "Role-based access control: customer and merchant",
      "Merchants create, update and delete products",
      "Customers manage a shopping cart and checkout into orders",
      "Zod request validation and strong-password rules",
      "File-based JSON database — no external DB setup",
    ],
  },
];
