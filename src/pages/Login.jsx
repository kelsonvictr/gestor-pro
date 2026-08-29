import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"
import styles from "./Login.module.css"

const Login = () => {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState(false)
  const navigate = useNavigate()

  const entrar = () => {
    axios.get("http://localhost:3000/usuarios?email=" + email + "&senha=" + senha)
      .then((res) => {
        if (res.data.length === 1) {
          localStorage.setItem("usuario", JSON.stringify(res.data[0]))
          navigate("/")
        } else {
          setErro(true)
        }
      })
  }

  return (
    <div className={styles.pagina}>
      <div className={styles.card}>
        <h1 className={styles.logo}>GestorPRO</h1>
        <div className={styles.campo}>
          <label>E-mail</label>
          <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className={styles.campo}>
          <label>Senha</label>
          <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <p className={styles.erro}>E-mail ou senha inválidos</p>}
        <button onClick={entrar}>Entrar</button>
        <Link to="/registro" className={styles.link}>Criar minha conta</Link>
      </div>
    </div>
  )
}

export default Login
