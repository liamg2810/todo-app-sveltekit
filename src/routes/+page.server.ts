import { db } from '$lib/server/db';
import { todoItem } from '$lib/server/db/schema';
import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	return { todoItems: await db.select().from(todoItem) };
};

export const actions = {
	create: async ({ cookies, request }) => {
		const data = await request.formData();
		const item = data.get('item');

		if (!item || typeof item !== 'string') {
			return fail(400, { item, missing: true });
		}

		await db.insert(todoItem).values({ name: item, completed: false }).returning();

		return { success: true };
	},
	toggle: async ({ cookies, request }) => {
		const data = await request.formData();
		const todo = data.get('todo');

		if (!todo) {
			return fail(400, { todo, missing: true });
		}

		const todoId = parseInt(todo.toString());

		if (isNaN(todoId)) {
			return fail(400, { todo, badID: true });
		}

		console.log(todoId);

		const current = await db
			.select({ completed: todoItem.completed })
			.from(todoItem)
			.where(eq(todoItem.id, todoId));

		if (current.length === 0) {
			return fail(400, { todo, notFound: true });
		}

		await db
			.update(todoItem)
			.set({ completed: !current[0].completed })
			.where(eq(todoItem.id, todoId));
	}
} satisfies Actions;
