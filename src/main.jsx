import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Home from "./pages/home";
import Ingresso from "./pages/ingresso";
import Leitura from "./pages/livro";
import Nota from "./pages/boletim";
import Dinheiro from "./pages/dolar";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/app" element={<App />} />   {/* página inicial */}
        <Route path="/" element={<Home />} /> {/* página Home */}
        <Route path="/ingresso" element={<Ingresso />} /> {/* página Ingresso */}
        <Route path="/livro" element={<Leitura />} /> {/* página Livro */}
        <Route path="/boletim" element={<Nota />} /> {/* página Boletim */}
        <Route path="/dinheiro" element={<Dinheiro />} /> {/* redireciona para Home se a rota não for encontrada */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
