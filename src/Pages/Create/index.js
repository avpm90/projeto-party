import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

export function GuestForm({ guest, list, save, error }) {
  const [cancel, setCancel] = useState(false);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = guest?.id ?? crypto.randomUUID();
    const item = {id, person:data.get("person").trim(), costume:data.get("costume").trim()};
    save(guest ? list.map(g => g.id === id ? item : g) : [...list,item], "/ingresso/"+id);
  }
  return <section className="panel">
    <span className="label">BDay • Episódio XXXII</span>
    {cancel ? <>
      <h1>Cancelar presença?</h1>
      <p>O ingresso de {guest.person} será removido da lista.</p>
      <button className="cta" onClick={() => setCancel(false)}>Manter ingresso</button>
      <button className="secondary" onClick={() => save(list.filter(g=>g.id!==guest.id), "/read")}>Sim, cancelar presença</button>
    </> : <>
      <h1>{guest ? "Editar ingresso" : "Quem vem?"}</h1>
      <form onSubmit={submit}>
        <label>Seu nome<input name="person" autoComplete="given-name" placeholder="Nome ou apelido" defaultValue={guest?.person} required pattern=".*\S.*" maxLength={40}/></label>
        <label>Vai fantasiado de quê?<input name="costume" placeholder="Ex. astronauta disco" defaultValue={guest?.costume} required pattern=".*\S.*" maxLength={50}/></label>
        <button className="cta">{guest ? "Salvar alterações" : "Gerar meu ingresso"}</button>
      </form>
      {guest && <button className="secondary" onClick={() => setCancel(true)}>Cancelar presença</button>}
      <p className="note">Demonstração • Dados salvos só neste navegador.</p>
      <Link to={guest ? "/read" : "/"}>Voltar</Link>
    </>}
    {error && <p role="alert">{error}</p>}
  </section>;
}

export function Create(props) {
  const [query] = useSearchParams();
  if (query.has("confirmar")) return <GuestForm {...props}/>;
  return <section className="poster">
    <div className="label"><span aria-hidden="true">✦</span> Aniversário do Angelo</div>
    <h1 aria-label="Episódio XXXII">
      <svg viewBox="0 0 510 240" aria-hidden="true">
        <defs>
          <linearGradient id="sun" x2="0" y2="1"><stop stopColor="#ffe697"/><stop offset=".48" stopColor="#ffb342"/><stop offset="1" stopColor="#ff642f"/></linearGradient>
          <path id="x" d="M0 0H50L65 34L83 0H132L92 66L132 136H80L65 100L49 136H-2L39 66Z"/>
        </defs>
        <g transform="translate(21 0) skewX(-6)">
          <text x="0" y="86" fontSize="96" textLength="482" lengthAdjust="spacingAndGlyphs" fill="#fff2d1">EPISÓDIO</text>
          <g transform="translate(9 96)" fill="url(#sun)">
            <use href="#x"/><use href="#x" x="130"/><use href="#x" x="260"/>
            <path d="M396 0h44v136h-44zM449 0h44v136h-44z"/>
          </g>
        </g>
      </svg>
    </h1>
    <h2>Uma festa à fantasia em outra galáxia.</h2>
    <p>Escolha sua fantasia e venha comemorar comigo<br className="wide"/> mais uma volta ao redor do Sol.</p>
    <Link className="cta" to="/?confirmar">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v3m0 2v4m0 2v3"/></svg>
      Confirmar presença <span aria-hidden="true">→</span>
    </Link>
  </section>;
}