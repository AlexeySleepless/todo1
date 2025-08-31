import type { FilterDictDescription } from "./types";

export const filtersName = {
    all: 'all',
    active: 'active',
    completed: 'completed'
} as const

export const filterParity: FilterDictDescription = {
    all: {
        label: "Все",
        filters: {},
    },
    active: {
        label: "Активные",
        filters: {completed: false},
    },
    completed: {
        label: "Завершенные",
        filters: {completed: true},
    }
};