import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	build: {
		outDir: 'dist',
		sourcemap: true, // Helps with debugging
		rollupOptions: {
			output: {
				manualChunks: undefined, // Prevents chunk splitting issues
			},
		},
	},
	preview: {
		port: 4173,
		host: '0.0.0.0', // Ensures server binds to all interfaces
		strictPort: true, // Fail if port is already in use
	},
	base: '/',
});
