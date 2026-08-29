import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Clientes from "./pages/Clientes.jsx"
import Fornecedores from "./pages/Fornecedores.jsx"
import Produtos from "./pages/Produtos.jsx"
import NaoEncontrada from "./pages/NaoEncontrada.jsx"
import ClienteNovo from "./pages/ClienteNovo.jsx"
import ClienteEditar from "./pages/ClienteEditar.jsx"

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="*" element={<NaoEncontrada />} />
        <Route path="/clientes/novo" element={<ClienteNovo />} />
        <Route path="/clientes/:id/editar" element={<ClienteEditar />} />
      </Routes>
    </div>
  )
}

export default App