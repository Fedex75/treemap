<script lang="ts" generics="TData, TValue">
	import {
		type ColumnDef,
		type ColumnFilter,
		getCoreRowModel,
		getFilteredRowModel,
		getSortedRowModel,
		type RowSelectionState,
		type SortingState,
		type VisibilityState
	} from '@tanstack/table-core';
	import {
		createSvelteTable,
		FlexRender,
		renderComponent
	} from '$lib/components/ui/data-table/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from '$lib/utils';
	import { Checkbox } from '../checkbox';
	import type { Component } from 'svelte';
	import Button from '../button/button.svelte';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import ChevronUp from '@lucide/svelte/icons/chevron-up';

	// Type for sub-row configuration
	type SubRow<TData> = {
		id: string;
		Component: Component<{ row: TData }>;
		cellClass?: ClassValue;
	};

	type DataTableProps<TData, TValue> = {
		columns: ColumnDef<TData, TValue>[];
		data: TData[];
		class?: ClassValue;
		headerClass?: ClassValue;
		wrapperClass?: ClassValue;
		initialSortingState?: SortingState;
		searchString?: string;
		visibleRows?: TData[];
		allowSelect?: boolean;
		selectedRows?: TData[];
		columnFilters?: ColumnFilter[];
		columnVisibility?: VisibilityState;

		// New sub-rows prop
		getSubRows?: (row: TData) => SubRow<TData>[];

		renderFooter?: (rows: TData[]) => any[];
		onRowClick?: (row: TData) => void;
	};

	let {
		data,
		columns,
		class: className,
		headerClass,
		wrapperClass,
		initialSortingState = [],
		searchString = '',
		visibleRows = $bindable(),
		allowSelect = false,
		selectedRows = $bindable(),
		columnFilters = [],
		columnVisibility = {},
		getSubRows,
		renderFooter,
		onRowClick
	}: DataTableProps<TData, TValue> = $props();

	let sorting = $state<SortingState>(initialSortingState);
	let globalFilter = $state<string | undefined>(undefined);
	let rowSelection = $state<RowSelectionState>({});

	// Track which sub-rows are expanded: Map<rowId, Set<subRowId>>
	let expandedRows = $state<Set<string>>(new Set());

	const toggleRowExpansion = (rowId: string) => {
		const newExpanded = new Set(expandedRows);

		if (newExpanded.has(rowId)) {
			newExpanded.delete(rowId);
		} else {
			newExpanded.add(rowId);
		}

		expandedRows = newExpanded;
	};

	let finalColumns: ColumnDef<TData, TValue>[] = [];
	if (allowSelect) {
		finalColumns.push({
			id: 'select',
			header: ({ table }) =>
				renderComponent(Checkbox, {
					checked: table.getIsAllPageRowsSelected(),
					indeterminate: table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected(),
					onCheckedChange: (value) => table.toggleAllPageRowsSelected(!!value),
					'aria-label': 'Select all'
				}),
			cell: ({ row }) =>
				renderComponent(Checkbox, {
					checked: row.getIsSelected(),
					onCheckedChange: (value) => row.toggleSelected(!!value),
					'aria-label': 'Seleccionar fila',
					onclick: (ev) => {
						ev.stopPropagation();
					}
				}),
			enableSorting: false,
			enableHiding: false
		});
	}

	finalColumns = finalColumns.concat(columns);

	if (getSubRows) {
		finalColumns.push({
			id: 'toggleExpand',
			cell: ({ row }) =>
				renderComponent(Button, {
					variant: 'ghost',
					Icon: expandedRows.has(row.id) ? ChevronUp : ChevronDown,
					onclick: (ev) => {
						ev.stopPropagation();
						toggleRowExpansion(row.id);
					}
				})
		});
	}

	const table = createSvelteTable({
		get data() {
			return data;
		},
		columns: finalColumns,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),

		onSortingChange: (updater) => {
			sorting = typeof updater === 'function' ? updater(sorting) : updater;
		},

		onGlobalFilterChange: (updater) => {
			globalFilter = typeof updater === 'function' ? updater(globalFilter) : updater;
		},

		onRowSelectionChange: (updater) => {
			rowSelection = typeof updater === 'function' ? updater(rowSelection) : updater;
		},

		state: {
			get sorting() {
				return sorting;
			},
			get globalFilter() {
				return globalFilter;
			},
			get columnFilters() {
				return columnFilters;
			},
			get columnVisibility() {
				return columnVisibility;
			},
			get rowSelection() {
				return rowSelection;
			}
		}
	});

	$effect(() => {
		const normalized = searchString === '' ? undefined : searchString;
		if (table.getState().globalFilter !== normalized) {
			table.setGlobalFilter(normalized);
		}
	});

	$effect(() => {
		visibleRows = table.getRowModel().rows.map((row) => row.original);
	});

	$effect(() => {
		selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);
	});

	// Helper to get column count including select column
	const getColumnCount = () => {
		return allowSelect ? columns.length + 1 : columns.length;
	};
</script>

<div class={cn(['rounded-md border', wrapperClass])}>
	<Table.Root class={className}>
		<Table.Header class={headerClass}>
			{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
				<Table.Row>
					{#each headerGroup.headers as header (header.id)}
						<Table.Head>
							{#if !header.isPlaceholder}
								<FlexRender
									content={header.column.columnDef.header}
									context={header.getContext()}
								/>
							{/if}
						</Table.Head>
					{/each}
				</Table.Row>
			{/each}
		</Table.Header>
		<Table.Body>
			{#each table.getRowModel().rows as row (row.id)}
				{@const subRows = getSubRows ? getSubRows(row.original) : undefined}

				<!-- Main Row -->
				<Table.Row
					data-state={row.getIsSelected() && 'selected'}
					onclick={() => {
						if (allowSelect) row.toggleSelected();
						if (onRowClick) onRowClick(row.original);
					}}
					class={cn([(onRowClick || allowSelect) && 'cursor-pointer'])}
				>
					{#each row.getVisibleCells() as cell (cell.id)}
						<Table.Cell>
							<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
						</Table.Cell>
					{/each}
				</Table.Row>

				<!-- Sub-Rows -->
				{#if subRows}
					{#each subRows as subRow (subRow.id)}
						{#if expandedRows.has(row.id)}
							<Table.Row class="hover:bg-transparent">
								<Table.Cell colspan={getColumnCount()} class={cn('p-0', subRow.cellClass)}>
									<subRow.Component row={row.original} />
								</Table.Cell>
							</Table.Row>
						{/if}
					{/each}
				{/if}
			{:else}
				<Table.Row>
					<Table.Cell colspan={getColumnCount()} class="h-24 text-center">
						Ningún elemento.
					</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
		{#if renderFooter}
			<Table.Footer>
				<Table.Row>
					{#each renderFooter(visibleRows ?? []) as cell, i}
						<Table.Cell class="font-medium">
							{cell}
						</Table.Cell>
					{/each}
				</Table.Row>
			</Table.Footer>
		{/if}
	</Table.Root>
</div>
