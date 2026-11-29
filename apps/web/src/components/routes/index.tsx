import { Route, Routes } from 'react-router';
import RootLayout from '@/components/RootLayout';
import HomePage from '@/page/home';

export default function Router() {
	return (
		<Routes>
			<Route element={<RootLayout />}>
				<Route index element={<HomePage />} />
			</Route>
		</Routes>
	);
}
