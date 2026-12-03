import { Routes, Route } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import BandForm from "./pages/BandForm";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Bandas from "./pages/Bandas";
import Conciertos from "./pages/Conciertos";

function App() {
  return (
    <>
      <Nav />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/bandas" element={<Bandas />} />
          <Route path="/conciertos" element={<Conciertos />} />
          <Route element={<ProtectedRoute />}>
          <Route path="/bandas/nueva" element={<BandForm />} />
        </Route>
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
