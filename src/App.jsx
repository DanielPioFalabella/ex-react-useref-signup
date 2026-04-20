import { useState } from "react";
import "./App.css"

const App = () => {
  const [fullName, setFullName] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [specializzation, setSpecializzation] = useState("")
  const [experienceYears, setExperienceYears] = useState()
  const [content, setContent] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName.trim() ||
      !username.trim() ||
      !password.trim() ||
      !specializzation.trim() ||
      !experienceYears.trim() ||
      experienceYears <= 0 ||
      !content.trim())
      {
        alert("non hai inserito tutti i dati correttamete!");
        return
      } else {
        console.log(fullName, username, password, specializzation, experienceYears, content)
      }
  }

  return (
    <>
      <div className="signup-section">
        <form onSubmit={handleSubmit}>
          {/* nome completo */}
          <input type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nome completo" />

          {/* username */}
          <input type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="username" />

          {/* password */}
          <input type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password" />

          {/* specializzazione */}
          <select value={specializzation}
            onChange={(e) => setSpecializzation(e.target.value)}>
            <option value="full stack">full stack</option>
            <option value="frontend">frontend</option>
            <option value="backend">backend</option>
          </select>

          {/* anni di esperienza */}
          <input type="number"
            value={experienceYears}
            onChange={(e) => setExperienceYears(e.target.value)}
            placeholder="anni di esperienza" />

          {/* breve descrizione dello sviluppatore */}
          <textarea value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="breve intro su di te..."></textarea>

            <button type="submit">Registrati</button>
        </form>
      </div>
    </>
  )
}

export default App