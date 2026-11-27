import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

// Tras publicar una versión nueva, una pestaña abierta puede pedir archivos que ya no existen:
// se recarga una vez para tomar la versión vigente (sin entrar en un ciclo si el fallo persiste).
window.addEventListener("vite:preloadError", (event) => {
  const ultima = Number(sessionStorage.getItem("recarga_por_version") ?? 0)
  if (Date.now() - ultima < 30_000) return
  event.preventDefault()
  sessionStorage.setItem("recarga_por_version", String(Date.now()))
  window.location.reload()
})

const root = document.getElementById("root")
if (!root) throw new Error("No se encontró el elemento #root")

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
