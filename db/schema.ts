import { sqliteTable,text,integer,index } from 'drizzle-orm/sqlite-core';
export const wallets=sqliteTable('wallets',{userId:text('user_id').primaryKey(),data:text('data').notNull(),version:integer('version').notNull().default(0),updatedAt:text('updated_at').notNull()});
export const history=sqliteTable('wallet_history',{id:text('id').primaryKey(),userId:text('user_id').notNull(),data:text('data').notNull(),createdAt:text('created_at').notNull()},t=>[index('history_user_created').on(t.userId,t.createdAt)]);
