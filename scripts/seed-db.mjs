import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(password, existingSalt) {
  const salt = existingSalt || crypto.randomBytes(16).toString("hex");
  const passwordHash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return { passwordHash, salt };
}

async function main() {
  console.log("Seeding Master Executive Admin Harshit Dwivedi to Neon PostgreSQL...");

  const { passwordHash, salt } = hashPassword("AdminPass2026!");

  const masterAdmin = await prisma.employee.upsert({
    where: { email: "dharshit1909@gmail.com" },
    update: {
      name: "Harshit Dwivedi",
      passwordHash,
      salt,
      department: "Executive Administration",
      status: "Approved",
      role: "Admin",
      telegramId: "@harshit_dwivedi409",
      telegramChatId: "1049254156",
      phone: "+91 7404028626",
    },
    create: {
      id: "admin-harshit",
      name: "Harshit Dwivedi",
      email: "dharshit1909@gmail.com",
      passwordHash,
      salt,
      department: "Executive Administration",
      status: "Approved",
      role: "Admin",
      telegramId: "@harshit_dwivedi409",
      telegramChatId: "1049254156",
      phone: "+91 7404028626",
    },
  });

  console.log("Master Executive Admin seeded successfully:", masterAdmin.name, `(${masterAdmin.email})`);

  // Seed Founding Launch Spots
  const spots = [
    { id: "spot-1", name: "Founding Spot #1", perks: "35% Discount on Custom Development & Dedicated Lead Architect", status: "Available" },
    { id: "spot-2", name: "Founding Spot #2", perks: "35% Discount on Custom Development & Dedicated Lead Architect", status: "Available" },
    { id: "spot-3", name: "Founding Spot #3", perks: "35% Discount on Custom Development & Dedicated Lead Architect", status: "Available" },
  ];

  for (const s of spots) {
    await prisma.foundingSpot.upsert({
      where: { id: s.id },
      update: { status: s.status, perks: s.perks },
      create: { id: s.id, name: s.name, status: s.status, perks: s.perks },
    });
  }

  console.log("Founding Launch Spots seeded successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
