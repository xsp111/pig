import { Outlet } from 'react-router';

export default function RootLayout() {
	return (
		<div className='h-screen flex flex-col items-center justify-center'>
			<Outlet />
		</div>
	);
}
