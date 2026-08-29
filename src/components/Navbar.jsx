import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Navbar.module.css"

const itens = [
  { to: "/clientes", label: "Clientes" },
  { to: "/fornecedores", label: "Fornecedores" },
  { to: "/produtos", label: "Produtos" },
]

const Navbar = ({ usuario }) => {
  const [ativo, setAtivo] = useState(window.location.pathname)
  const navigate = useNavigate()

  const sair = () => {
    localStorage.removeItem("usuario")
    navigate("/login")
  }

  return (
    <nav className={styles.sidebar}>
      <Link to="/" className={styles.logo} onClick={() => setAtivo("/")}>
        GestorPRO
      </Link>
      <div className={styles.links}>
        {itens.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setAtivo(item.to)}
            className={ativo === item.to ? `${styles.link} ${styles.ativo}` : styles.link}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className={styles.rodape}>
        <span className={styles.usuario}>Olá, {usuario.nome}</span>
        <button onClick={sair} className={styles.sair}>Sair</button>
      </div>
    </nav>
  )
}

export default Navbar
