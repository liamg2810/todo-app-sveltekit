<script lang="ts">
	import { onMount } from 'svelte';

	let {data, form} = $props();

	let completed = $state(0);
	let loadingComplete = $state(true);

	onMount(() => {
		const total = data.todoItems.length;
		let running = 0;

		data.todoItems.forEach(t => {
			if (t.completed) running++;
		});

		completed = Math.round((running / total) * 100)
		loadingComplete = false;
	})
</script>

<form method="post" action="?/create">
	{#if form?.missing}<p>The item is required.</p>{/if}
	<input type="text" name="item" placeholder="Item">
	<button type="submit">Submit</button>
</form>

<table class="table-auto mt-4">
	<thead class="bg-slate-300">
		<tr>
			<th>Name</th>
			<th>Completed</th>
		</tr>
	</thead>

	<tbody>
		{#each data.todoItems as d}
		<tr class="even:bg-slate-50">
			<td>{d.name}</td>
			<td class="flex justify-center w-full">
				<form method="post" action="?/toggle">
					<input type="hidden" name="todo" value={d.id} />
					<input id={d.id.toString()} type="checkbox" checked={d.completed} onchange={(e) => e.currentTarget.form?.requestSubmit()}>
				</form>
			</td>
		</tr>
		{/each}
	</tbody>
</table>

{#if !loadingComplete}
<p>Completed {completed}%</p>
{/if}