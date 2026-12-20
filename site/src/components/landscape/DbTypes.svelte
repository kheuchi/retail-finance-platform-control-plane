<script lang="ts">
  /* "Database types" tab of the market landscape, in general (not this project): why the other kinds of database are
     still needed when RAG and GraphRAG can search huge amounts of text. Question picker, the kinds of store,
     a three-way comparison, where RAG sits, Q&A. */
  import Icon from "../Icon.svelte";
  import { DBTYPES, COMPARE, QUESTIONS, DBQA, TERMS, TERMS_HEAD, TERMS_NOTES } from "../../data/databases";

  let { C }: { C: Record<string, string> } = $props();

  let qi = $state(0);
  let open = $state<string | null>(null);
  const q = $derived(QUESTIONS[qi]);
  const best = $derived(DBTYPES.find(d => d.id === q.best)!);
  const V = { good: "works", partly: "only partly", fails: "fails" };
</script>

<main><div class="wrap db">
  <section class="intro">
    <h2>If RAG and GraphRAG can search anything, why do we still need other databases?</h2>
    <p><b>Short answer:</b> RAG and GraphRAG are not databases; they are ways of <em>reading</em> one. RAG reads a vector database, and GraphRAG reads a graph database. Both return <em>a few pieces that mean something close to the question</em>, and an LLM writes the answer from them. That is ideal for understanding text. It is the wrong tool when you need <b>exact totals over everything</b>, <b>safe writes</b> (a payment, an order), <b>millisecond answers</b> for millions of users, or <b>what is true right now</b>. Each database type exists because it does one of those jobs better than anything else.</p>
  </section>

  <section class="panel2">
    <h2>Try it: which tool answers this question?</h2>
    <div class="qs" role="group" aria-label="Example questions">
      {#each QUESTIONS as x, i}<button class="qb" aria-pressed={i === qi} onclick={() => (qi = i)}><small>{x.who}</small>{x.q}</button>{/each}
    </div>
    <div class="ans">
      <div class="side" style="--c:var({C[best.c]})">
        <span class="lbl">Best tool</span>
        <div class="bh"><Icon k={best.ic} size={22} /><b>{best.n}</b></div>
        <p>{q.why}</p>
      </div>
      <div class="side rag {q.rag}">
        <span class="lbl">RAG?</span>
        <div class="bh"><span class="verdict">RAG {V[q.rag]}</span></div>
        <p>{q.ragWhy}</p>
      </div>
      <div class="side rag {q.graph}">
        <span class="lbl">GraphRAG?</span>
        <div class="bh"><span class="verdict">GraphRAG {V[q.graph]}</span></div>
        <p>{q.graphWhy}</p>
      </div>
    </div>
  </section>

  <section>
    <h2>Where RAG sits: on top of databases, not instead of them</h2>
    <div class="stack">
      <div style="--c:var(--people)"><b>Question</b>from a person or an app</div>
      <div style="--c:var(--agent)"><b>LLM</b>understands, plans, writes the answer. Not a store: it knows patterns, not your records</div>
      <div class="split">
        <div style="--c:var(--know)"><b>RAG / GraphRAG</b>find passages and links by meaning</div>
        <div style="--c:var(--data)"><b>Queries and tools</b>the LLM writes SQL or calls an API, the database computes</div>
      </div>
      <div class="split">
        <div style="--c:var(--know)"><b>Vector · search · graph databases</b>built from documents</div>
        <div style="--c:var(--data)"><b>Relational · warehouse · key-value · time-series</b>the facts and the numbers</div>
      </div>
      <div style="--c:var(--base)"><b>Storage</b>files, object storage, data lake</div>
    </div>
    <p class="hint">Text questions go left, fact and number questions go right. Most real assistants use both.</p>
  </section>

  <section>
    <h2>Words that get mixed up: OLTP, OLAP, warehouse, ClickHouse, lake, lakehouse</h2>
    <p class="hint"><b>OLTP</b> (online transaction processing) = many small writes and reads of single records, now. <b>OLAP</b> (online analytical processing) = few big reads that add up millions of rows.</p>
    <div class="tw">
      <table class="t terms">
        <thead><tr>{#each TERMS_HEAD as h}<th>{h}</th>{/each}</tr></thead>
        <tbody>{#each TERMS as r}<tr>{#each r as c, i}<td class={i === 0 ? "rh" : ""}>{c}</td>{/each}</tr>{/each}</tbody>
      </table>
    </div>
    <div class="notes">
      {#each TERMS_NOTES as [t, d]}<div><b>{t}</b>{d}</div>{/each}
    </div>
  </section>

  <section>
    <h2>The kinds of database, and whether RAG could replace each</h2>
    <p class="hint">Click a card for the detail.</p>
    <div class="cards">
      {#each DBTYPES as d}
        <button class="dc" class:on={open === d.id} class:best={d.id === q.best} style="--c:var({C[d.c]})" aria-expanded={open === d.id} onclick={() => (open = open === d.id ? null : d.id)}>
          <span class="hd"><Icon k={d.ic} size={18} /><b>{d.n}</b></span>
          <span class="kid">{d.kid}</span>
          {#if open === d.id}
            <dl>
              <dt>How it stores data</dt><dd>{d.shape}</dd>
              <dt>Good at</dt><dd>{d.good}</dd>
              <dt>Bad at</dt><dd>{d.bad}</dd>
              <dt>Products</dt><dd>{d.ex}</dd>
              <dt>Could RAG replace it?</dt><dd>{d.vs}</dd>
            </dl>
          {/if}
        </button>
      {/each}
    </div>
  </section>

  <section>
    <h2>Databases, RAG and GraphRAG, side by side</h2>
    <div class="tw">
      <table class="t">
        <thead><tr><th></th><th>Databases (SQL, NoSQL)</th><th>RAG (vector search + LLM)</th><th>GraphRAG (knowledge graph + LLM)</th></tr></thead>
        <tbody>{#each COMPARE as [r, a, b, c]}<tr><td class="rh">{r}</td><td>{a}</td><td>{b}</td><td>{c}</td></tr>{/each}</tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Questions people ask</h2>
    <div class="tw"><table class="t qa"><tbody>{#each DBQA as [a, b]}<tr><td class="rh">{a}</td><td>{b}</td></tr>{/each}</tbody></table></div>
  </section>
</div></main>
