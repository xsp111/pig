import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@/styles/global.css';
import Router from '@/components/routes';

createRoot(document.getElementById('root')!).render(
	<BrowserRouter>
		<Router />
	</BrowserRouter>,
);
