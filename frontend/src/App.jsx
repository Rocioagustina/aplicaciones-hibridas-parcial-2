import { Routes, Route } from "react-router-dom";
import "./App.css";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Bandas from "./pages/Bandas";
import Conciertos from "./pages/Conciertos";
import ProtectedRoute from "./components/ProtectedRoute";
import NuevoConcierto from "./pages/NuevoConcierto";
import BandForm from "./pages/BandForm";

function App() {
  return (
    <>
      <Nav />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/bandas" element={<Bandas />} />
          <Route path="/conciertos" element={<Conciertos />} />

          {/* Rutas para usuarios AUTENTICADOS */}
          <Route element={<ProtectedRoute />}>
            <Route path="/bandas/nueva" element={<BandForm />} />
            <Route path="/conciertos/nuevo" element={<NuevoConcierto />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;