import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Kmi from "./kmi.tsx";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/dashboard" element={<div>Dashboard</div>} />
    <Route path="/" element={<Kmi />} />
    </Routes>
    </Router>
)
}

    export default App