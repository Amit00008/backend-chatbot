// src/lib/schema.js
import { mysqlTable, serial, varchar, text } from "drizzle-orm/mysql-core";

// Table for storing chat sessions
export const chats = mysqlTable("chats", {
    id: serial("id").primaryKey(),
    userId: varchar("userId", { length: 255 }).notNull(),
    title: varchar("title", { length: 255 }),
    createdAt: timestamp("createdAt").defaultNow(),
});

// Table for storing AI agent configurations
export const aiAgents = mysqlTable("ai_agents", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text(),
    configuration: text(), // JSON string for flexible configs
    createdAt: timestamp("createdAt").defaultNow(),
});
