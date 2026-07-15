import { db } from "../src/db"; // यहाँ से आपका कनेक्शन आएगा
import { admins } from "../src/db/schema";
import bcrypt from "bcryptjs";

async function seed() {
    console.log("Seeding admin using src/db connection...");

    const username = "admin";
    const rawPassword = "Purab@2003";

    // पासवर्ड को Hash करना
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    try {
        await db.insert(admins).values({
            username: username,
            password: hashedPassword,
        });
        console.log("Admin user created successfully! ✅");
    } catch (error) {
        console.error("Error inserting data:", error);
        console.log("⚠️ ध्यान दें: अगर 'relation does not exist' आ रहा है, तो मतलब टेबल अभी भी डेटाबेस में नहीं बना है।");
    }
}

seed();