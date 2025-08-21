import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';
import { Providers } from '@/providers';

import './index.css';

console.info('Main.jsx loaded - about to render React app');

try {
	const rootElement = document.getElementById('root');
	console.info('Root element found:', !!rootElement);

	if (!rootElement) {
		throw new Error('Root element not found');
	}

	const root = createRoot(rootElement);
	console.info('React root created');

	root.render(
		<StrictMode>
			<Providers>
				<App />
			</Providers>
		</StrictMode>,
	);

	console.info('React app rendered successfully');
} catch (error) {
	console.error('Error rendering React app:', error);
}

// createRoot(document.getElementById('root')).render(
// 	<StrictMode>
// 		<Providers>
// 			<App />
// 		</Providers>
// 	</StrictMode>,
// );
