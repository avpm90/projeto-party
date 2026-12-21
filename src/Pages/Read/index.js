import { Link } from "react-router-dom";

export function Read({list}) {
  return <section className="panel">
    <span className="label">Episódio XXXII</span>
    <h1>Confirmados ({list.length})</h1>
    {!list.length && <p>A pista ainda está vazia. Que tal chegar primeiro?</p>}
    <ul>{list.map(g => <li key={g.id}>
      <div><b>{g.person}</b><br/>{g.costume}</div>
      <Link to={"/ingresso/"+g.id}>Ingresso</Link>
      <Link to={"/update/"+g.id}>Editar</Link>
    </li>)}</ul>
    <Link className="cta" to="/?confirmar">Confirmar presença</Link>
    <p className="note">Demonstração • Lista salva só neste navegador.</p>
  </section>;
}