declare module 'virtual:pear-pages' {
	export const pages: import('./pages').PearPage[];
}

declare module 'virtual:pear-home' {
	export const lessons: { label: string; text: string; example: import('./Example').ExampleProps }[];
}

declare module 'virtual:pear-search' {
	export const entries: import('./searchIndex').SearchEntry[];
}
