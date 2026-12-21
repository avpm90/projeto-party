import "./App.css";
import { useState, useEffect } from "react";
import { Link, Routes, Route, useLocation, useNavigate, useParams } from "react-router-dom";
import { Create } from "./Pages/Create";
import { Read } from "./Pages/Read";
import { Update } from "./Pages/Update";

const key = "bday.xxxii.guests.v1";
function load() {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(list) && list.every(g => g && ["id","person","costume"].every(k => typeof g[k] === "string"))) return list;
  } catch {}
  return null;
}

function Ticket({list}) {
  const {id} = useParams();
  const guest = list.find(g => g.id === id);
  if (!guest) return <Missing />;
  return <section className="panel">
    <span className="label">Presença confirmada</span>
    <h1>Tá na lista!</h1>
    <article className="pass">
      <div className="stub">BDAY ✦ XXXII</div>
      <div className="details">
        <small>Convidado</small><strong>{guest.person}</strong>
        <small>Fantasia</small><b>{guest.costume}</b>
        <div className="barcode" /> Nº {id.slice(0,8).toUpperCase()}
      </div>
    </article>
    <button className="cta" onClick={() => window.print()}>Imprimir ou salvar em PDF</button>
    <Link className="secondary" to={"/update/"+id}>Editar ou cancelar presença</Link>
  </section>;
}

export function Missing() {
  return <section className="panel"><h1>Ingresso não encontrado</h1><Link to="/read">Ver lista neste navegador</Link></section>;
}

export default function App() {
  const [list, setList] = useState(load);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  useEffect(() => {
    setError("");
    window.scrollTo(0,0);
    document.querySelector("main").focus();
  }, [pathname, search]);
  useEffect(() => {
    const refresh = () => setList(load());
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  function save(next, destination) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setList(next);
      navigate(destination);
    } catch {
      setError("Não consegui salvar. Confira se o navegador permite armazenamento local.");
    }
  }
  return <div className={pathname === "/" && !search ? "scene home" : "scene"}>
    <header>
      <Link className="brand" to="/" aria-label="BDay, convite"><img src={process.env.PUBLIC_URL + "/orbita.svg"} alt="" />BDAY</Link>
      <Link className="guests" to={pathname === "/read" ? "/" : "/read"}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2q0-4 7-4t7 4v2M15 5q6 3 0 6M18 14q4 1 4 6"/></svg>
        {pathname === "/read" ? "Voltar ao convite" : "Lista de convidados"}
      </Link>
    </header>
    <main tabIndex="-1">
      {list === null ? <section className="panel" role="alert">Não foi possível ler a lista. Confira o armazenamento local e recarregue a página.</section> :
      <Routes>
        <Route path="/" element={<Create list={list} save={save} error={error} />} />
        <Route path="/read" element={<Read list={list} />} />
        <Route path="/update/:id" element={<Update list={list} save={save} error={error} />} />
        <Route path="/ingresso/:id" element={<Ticket list={list} />} />
        <Route path="*" element={<Missing />} />
      </Routes>}
    </main>
  </div>;
}