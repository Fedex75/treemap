import type { Column } from '@tanstack/table-core';
import HeaderSort from './header-sort.svelte';

import { renderComponent } from './';

export function sortableHeader<TData>(title: string) {
    return ({ column }: { column: Column<TData, unknown>; }) =>
        renderComponent(HeaderSort, {
            title,
            onclick: column.getToggleSortingHandler(),
            sortDirection: column.getIsSorted()
        });
}
