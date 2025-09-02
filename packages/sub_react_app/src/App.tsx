import { Routes, Route, Link } from 'react-router-dom';
function Home() {
    return <h2>子应用 Home</h2>;
}
function About() {
    return <h2>子应用 About</h2>;
}
function NotFound() {
    return <h2>404 页面</h2>;
}
export default function App() {
    return (
        <div>
            <nav>
                <Link to="/home">Home</Link> | <Link to="/about">About</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}
