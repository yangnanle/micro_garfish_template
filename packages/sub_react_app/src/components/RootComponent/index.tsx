import { BrowserRouter } from 'react-router-dom';
import App from '@/App';

export default function RootComponent({ basename }: { basename: string }) {
    return (
        <BrowserRouter basename={basename}>
            <App />
        </BrowserRouter>
    );
}
