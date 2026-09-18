import { Route, Routes } from "react-router-dom";
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import Layout from "./components/Layout"
import Layout from "./components/Sear"

function App() {
  return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
            </Route>
        </Routes>
    )
}

export default App;
