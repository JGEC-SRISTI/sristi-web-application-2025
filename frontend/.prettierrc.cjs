/** @type {import("prettier").Config} */
module.exports = {
	// Formatting rules
	printWidth: 100, // Max line length before wrapping
	tabWidth: 4, // Number of spaces per tab
	useTabs: true, // Indent with spaces, not tabs
	semi: true, // Always add semicolons
	singleQuote: false, // Use double quotes for strings
	quoteProps: "as-needed", // Only add quotes around object keys when necessary
	jsxSingleQuote: false, // Double quotes in JSX
	trailingComma: "es5", // Trailing commas where valid in ES5
	bracketSpacing: true, // Add spaces inside object braces
	bracketSameLine: false, // JSX closing bracket on its own line
	arrowParens: "always", // Always wrap arrow function params
	proseWrap: "preserve", // Don't wrap markdown text
	htmlWhitespaceSensitivity: "css",
	endOfLine: "lf", // Unix-style line endings
	singleAttributePerLine: false, // Multiple attributes in a single line if short enough

	// Plugins
	plugins: ["prettier-plugin-tailwindcss"],

	// Tailwind-specific
	tailwindConfig: "./frontend/tailwind.config.js", // Ensure it knows where your Tailwind config is
};
