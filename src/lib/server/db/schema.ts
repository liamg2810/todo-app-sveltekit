import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const user = sqliteTable('user', {
	id: integer('id').primaryKey(),
	age: integer('age')
});

export const todoItem = sqliteTable('todoItems', {
	id: integer().primaryKey(),
	name: text('name').notNull(),
	completed: integer({ mode: 'boolean' }).notNull().default(false)
});
