import { useState, useMemo, useRef } from "react";
import "./App.css"

const App = () => {
  const fullNameRef = useRef();
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const specializationRef = useRef();
  const experienceYearsRef = useRef();
  const [content, setContent] = useState("")

  const letters = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullName = fullNameRef.current.value
    const specialization = specializationRef.current.value
    const experienceYears = experienceYearsRef.current.value

    if (!fullName.trim() ||
      !username.trim() ||
      !password.trim() ||
      !specialization.trim() ||
      !experienceYears.trim() ||
      experienceYears <= 0 ||
      !content.trim() ||
      !isUsernameValid ||
      !isPasswordValid ||
      !isContentValid
    ) {
      alert("non hai inserito tutti i dati correttamete!");
      return
    }
    console.log({ fullName, username, password, specialization, experienceYears, content })
  }

  const isUsernameValid = useMemo(() => {
    const validation = username.split("").every(char => {
      return (
        letters.includes(char.toLowerCase()) ||
        numbers.includes(char)
      )
    })
    return validation && username.trim().length >= 6
  }, [username]);

  const isPasswordValid = useMemo(() => {
    return (
      password.trim().length >= 8 &&
      password.split("").some(char => letters.includes(char)) &&
      password.split("").some(char => numbers.includes(char)) &&
      password.split("").some(char => symbols.includes(char))
    )
  }, [password]);

  const isContentValid = useMemo(() => {
    return (
      content.trim().length >= 100 &&
      content.trim().length <= 1000
    )
  }, [content])

  return (
    <>
      <div className="signup-section">
        <form onSubmit={handleSubmit}>
          {/* nome completo */}
          <input type="text"
            ref={fullNameRef}
            placeholder="Nome completo" />

          {/* username */}
          <input type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="username" />
          {username.trim() && (
            <p style={{ color: isUsernameValid ? "green" : "red" }}>
              {isUsernameValid ? "username valido" : "l'username deve contenere almeno 6 caratteri alfanumerici"}
            </p>
          )}

          {/* password */}
          <input type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password" />
          {password.trim() && (
            <p style={{ color: isPasswordValid ? "green" : "red" }}>
              {isPasswordValid ? "password valida" : "la password deve contenere almeno 8 caratteri di cui 1 lettera, 1 numero e 1 simbolo"}
            </p>
          )}

          {/* specializzazione */}
          <select ref={specializationRef}>
            <option value="">seleziona...</option>
            <option value="full stack">full stack</option>
            <option value="frontend">frontend</option>
            <option value="backend">backend</option>
          </select>

          {/* anni di esperienza */}
          <input type="number"
            ref={experienceYearsRef}
            placeholder="anni di esperienza" />

          {/* breve descrizione dello sviluppatore */}
          <textarea value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="breve intro su di te..." />
          {content.trim() && (
            <p style={{ color: isContentValid ? "green" : "red" }}>
              {isContentValid ? "descrizione valida" : "usa tra 100 e 1000 caratteri"}
            </p>
          )}

          <button type="submit">Registrati</button>
        </form>
      </div>
    </>
  )
}

export default App