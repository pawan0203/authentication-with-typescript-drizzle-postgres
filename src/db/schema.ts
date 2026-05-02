// tables define honge

import { boolean,integer,text,timestamp, pgTable,uuid, varchar } from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
    fristName: varchar('first_name', { length: 45 }).notNull(),
  lastName:varchar('last_name',{length:45}).notNull(),
    email: varchar('email', { length: 322 }).notNull().unique(),
    emailVerified: boolean('email_verified').default(false).notNull(),

    password: varchar('password', { length: 66 }),
    salt: text('salt'),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate(() => new Date()),
    
  
});