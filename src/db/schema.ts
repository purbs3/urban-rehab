import { pgTable, serial, text, timestamp, varchar, integer, boolean, decimal, jsonb, date } from "drizzle-orm/pg-core";

// ─── 1. USER & OTP AUTHENTICATION TABLES ───
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  mobile: varchar("mobile", { length: 20 }).unique().notNull(), // लॉगिन का मुख्य जरिया
  role: varchar("role", { length: 20 }).notNull().default("patient"), // 'admin' | 'therapist' | 'patient'
  b2bPartner: varchar("b2b_partner", { length: 100 }), // e.g., 'turf_arena' फॉर स्पोर्ट्स सेग्रिगेसन
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const otpVerifications = pgTable("otp_verifications", {
  id: serial("id").primaryKey(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  otp: varchar("otp", { length: 6 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});


export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
});

// ─── 2. LEADS (EXISTING) ───
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  mode: varchar("mode", { length: 50 }).notNull(), // home_visit, clinic, video
  status: varchar("status", { length: 50 }).notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 3. PRODUCTS (E-COMMERCE) ───
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  nameHi: varchar("name_hi", { length: 255 }),
  description: text("description"),
  descriptionHi: text("description_hi"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  category: varchar("category", { length: 100 }).notNull(),
  imageUrl: text("image_url"),
  stock: integer("stock").notNull().default(0),
  isBestseller: boolean("is_bestseller").default(false),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5"),
  reviewCount: integer("review_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 4. SUBSCRIPTIONS (URBAN CARE+) ───
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  plan: varchar("plan", { length: 50 }).notNull(), // basic, pro, family
  billingCycle: varchar("billing_cycle", { length: 20 }).notNull(), // monthly, yearly
  status: varchar("status", { length: 50 }).notNull().default("active"),
  startDate: timestamp("start_date").defaultNow().notNull(),
  endDate: timestamp("end_date"),
  autoRenew: boolean("auto_renew").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 5. CLINICAL EXERCISES (UPDATED LOCAL HEP DATABASE) ───
export const exercises = pgTable("exercises", {
  id: serial("id").primaryKey(),
  exerciseCode: varchar("exercise_code", { length: 50 }).unique().notNull(), // e.g., PT-NEURO-001
  name: varchar("name", { length: 255 }).notNull(),
  nameHi: varchar("name_hi", { length: 255 }),
  category: varchar("category", { length: 100 }).notNull(), // Neuro-Rehab, MSK, Sports, Geriatric
  bodyPart: varchar("body_part", { length: 100 }).notNull(), // Target Area: Lumbar, Knee, Cervical
  targetCondition: varchar("target_condition", { length: 100 }), // SCI, Stroke, Frozen Shoulder, ACL
  difficulty: varchar("difficulty", { length: 50 }).notNull().default("medium"),
  instructions: jsonb("instructions").notNull(), // JSONB Array for multi-step structured clinical instructions
  defaultSets: integer("default_sets").default(3),
  defaultReps: integer("default_reps").default(10),
  youtubeVideoId: varchar("youtube_video_id", { length: 50 }).notNull(), // For seamless video embed/shorts
  thumbnailUrl: text("thumbnail_url"), // Fetched via YouTube Data API v3
  points: integer("points").notNull().default(15), // Gamification points
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 6. PATIENT EXERCISE ASSIGNMENTS (WITH REFERENCES) ───
export const patientAssignments = pgTable("patient_assignments", {
  id: serial("id").primaryKey(),
  patientMobile: varchar("patient_mobile", { length: 20 }).notNull(),
  exerciseId: integer("exercise_id").references(() => exercises.id, { onDelete: "cascade" }).notNull(), // Linked to our local library
  dayOfPlan: integer("day_of_plan").notNull().default(1),
  customSets: integer("custom_sets").default(3), // Admin customizable
  customReps: integer("custom_reps").default(10), // Admin customizable
  completed: boolean("completed").notNull().default(false),
  assignedAt: timestamp("assigned_at").defaultNow().notNull(),
});

// ─── 7. PATIENT PROGRESS & GAMIFICATION ───
export const patientProgress = pgTable("patient_progress", {
  id: serial("id").primaryKey(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  totalPoints: integer("total_points").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  exercisesCompleted: integer("exercises_completed").notNull().default(0),
  badges: jsonb("badges").default([]), // For unlocked gamified badges
  lastActivityDate: timestamp("last_activity_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── 8. EXERCISE LOGS & PAIN TRACKER ───
export const exerciseLogs = pgTable("exercise_logs", {
  id: serial("id").primaryKey(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  exerciseId: integer("exercise_id").references(() => exercises.id, { onDelete: "cascade" }).notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
  pointsEarned: integer("points_earned").notNull().default(0),
  duration: integer("duration"), // Actual time taken by patient (seconds)
});

// Pain Logger Schema Example
export const painLogs = pgTable("pain_logs", {
  id: serial("id").primaryKey(),
  patientMobile: varchar("patient_mobile", { length: 20 }).notNull(),
  painScore: integer("pain_score").notNull(), // 1 to 10 from slider
  loggedAt: timestamp("logged_at").defaultNow().notNull(),
});

// ─── 9. CART ITEMS ───
export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  productId: integer("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  quantity: integer("quantity").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 10. B2B PARTNER & CAMP INQUIRIES ───
export const partnerInquiries = pgTable("partner_inquiries", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name", { length: 255 }).notNull(),
  contactName: varchar("contact_name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  partnerType: varchar("partner_type", { length: 100 }).notNull(), // Corporate, Gym, Sports Club
  employeeCount: varchar("employee_count", { length: 50 }),
  message: text("message"),
  status: varchar("status", { length: 50 }).notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 11. AI CHAT LOGS ───
export const chatLogs = pgTable("chat_logs", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  userMessage: text("user_message").notNull(),
  aiResponse: text("ai_response").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 12. APPOINTMENTS ───
export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  mobile: varchar("mobile", { length: 20 }).notNull(), // पेशेंट को ट्रैक करने के लिए
  mode: varchar("mode", { length: 50 }).notNull(), // home_visit, clinic, video
  appointmentDate: date("appointment_date").notNull(),
  appointmentTime: varchar("appointment_time", { length: 20 }).notNull(),
  locationDetails: text("location_details"), // घर के पते के लिए
  status: varchar("status", { length: 50 }).notNull().default("pending"), // pending, confirmed, completed, cancelled
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── 13. PAYMENTS / TRANSACTIONS ───
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  appointmentId: integer("appointment_id").references(() => appointments.id, { onDelete: "cascade" }),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentStatus: varchar("payment_status", { length: 50 }).notNull().default("pending"), // pending, paid, failed
  razorpayOrderId: varchar("razorpay_order_id", { length: 255 }),
  razorpayPaymentId: varchar("razorpay_payment_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
