<script lang="ts">
  /* Market landscape: every vendor of the big data and AI market as a tile, by layer, with a 1-5 scorecard.
     Pick a lens to colour the tiles by one criterion; pick a tile to open its scorecard. The layer is in the URL hash. */
  import { onMount } from "svelte";
  import Icon from "../Icon.svelte";
  import DbTypes from "./DbTypes.svelte";
  import type { MBand, Vendor } from "../../data/types";

  let { MARKET, CRIT, C }: { MARKET: MBand[]; CRIT: [string, string, string][]; C: Record<string, string> } = $props();

  const avg = (v: Vendor) => Math.round((v.s.reduce((a, b) => a + b, 0) / v.s.length) * 10) / 10;
  const USED: Record<string, string> = { built: "Used in this platform", target: "In the enterprise target" };

  let lens = $state(-1);                       // -1 = overall, else index into CRIT
  let only = $state(false);                    // only what this platform uses
  let band = $state("all");
  let sub = $state<"vendors" | "databases">("vendors");   // sub-tab; #databases in the URL
  let cur = $state<{ v: Vendor; b: MBand; g: string }>({ v: MARKET[0].g[0][1][0], b: MARKET[0], g: MARKET[0].g[0][0] });

  const score = (v: Vendor) => (lens < 0 ? avg(v) : v.s[lens]);
  const tone = (x: number) => (x >= 4.5 ? "t5" : x >= 3.75 ? "t4" : x >= 3 ? "t3" : x >= 2 ? "t2" : "t1");
  const fmt = (x: number) => (lens < 0 ? x.toFixed(1) : String(x));
  const shown = $derived(MARKET.filter(b => band === "all" || b.id === band));
  const peers = $derived(cur.b.g.find(([g]) => g === cur.g)![1].slice().sort((a, b) => score(b) - score(a)));
  const count = MARKET.reduce((n, b) => n + b.g.reduce((m, [, vs]) => m + vs.length, 0), 0);

  const leaders = $derived(MARKET.flatMap(b => b.g.map(([g, vs]) => {
    const r = vs.slice().sort((x, y) => score(y) - score(x));
    return { b, g, top: r[0], next: r[1], ours: vs.filter(v => v.us) };
  })));

  function pick(v: Vendor, b: MBand, g: string) { cur = { v, b, g }; if (matchMedia("(max-width: 1000px)").matches) document.getElementById("card")?.scrollIntoView({ behavior: "smooth" }); }
  function setSub(k: typeof sub) { sub = k; try { history.replaceState(null, "", k === "databases" ? "#databases" : location.pathname); } catch { /* sandboxed */ } window.scrollTo(0, 0); }
  function setBand(id: string) { band = id; try { history.replaceState(null, "", id === "all" ? location.pathname : "#" + id); } catch { /* sandboxed */ } }
  function fromHash() { const h = location.hash.slice(1); sub = h === "databases" ? "databases" : "vendors"; band = MARKET.some(b => b.id === h) ? h : "all"; }
  onMount(() => { fromHash(); window.addEventListener("hashchange", fromHash); return () => window.removeEventListener("hashchange", fromHash); });
</script>

<div class="bar"><div class="wrap">
  <div class="row" role="tablist" aria-label="Market landscape view">
    <span class="lbl">View</span>
    <button class="tab view" role="tab" aria-selected={sub === "vendors"} onclick={() => setSub("vendors")}>Vendors and scorecards</button>
    <button class="tab view" role="tab" aria-selected={sub === "databases"} onclick={() => setSub("databases")}>Database types: why not just RAG?</button>
  </div>
  {#if sub === "vendors"}
  <div class="row" role="group" aria-label="Layer">
    <span class="lbl">Layer</span>
    <button class="tab" aria-pressed={band === "all"} onclick={() => setBand("all")}>All</button>
    {#each MARKET as b}<button class="tab" aria-pressed={band === b.id} onclick={() => setBand(b.id)}>{b.h}</button>{/each}
  </div>
  <div class="row" role="group" aria-label="Colour the tiles by">
    <span class="lbl">Score by</span>
    <button class="tab" aria-pressed={lens === -1} onclick={() => (lens = -1)}>Overall</button>
    {#each CRIT as [, n, plain], i}<button class="tab" aria-pressed={lens === i} title={plain} onclick={() => (lens = i)}>{n}</button>{/each}
    <label class="only"><input type="checkbox" bind:checked={only} /> Only what this platform uses</label>
  </div>
  <div class="legend">
    <span class="lbl">Score</span>
    {#each [["t1", "1"], ["t2", "2"], ["t3", "3"], ["t4", "4"], ["t5", "5"]] as [t, l]}<span><span class="sc {t}">{l}</span></span>{/each}
    <span><span class="dot s-built"></span>used in this platform</span>
    <span><span class="dot s-target"></span>in the enterprise target</span>
  </div>
  {/if}
</div></div>

{#if sub === "databases"}
  <DbTypes {C} />
{:else}

<main><div class="wrap mk">
  <div class="bands">
    {#each shown as b (b.id)}
      <section class="band" style="--c:var({C[b.c]})">
        <h2>{b.h}<small>{b.sm}</small></h2>
        <div>
          <p class="trend"><b>Trend</b> {b.trend}</p>
          <div class="groups">
            {#each b.g as [gh, vs]}
              <div class="group">
                <h3>{gh}</h3>
                <div class="tiles">
                  {#each vs as v}
                    <button class="tile" class:dim={only && !v.us} aria-current={cur.v === v ? "true" : undefined} onclick={() => pick(v, b, gh)}>
                      <span class="hd"><Icon k={v.ic} size={16} /><span class="n">{v.n}</span></span>
                      <span class="c">{v.c}</span>
                      <span class="sc {tone(score(v))}" aria-label="score {fmt(score(v))} of 5">{fmt(score(v))}</span>
                      {#if v.us}<span class="s s-{v.us}" title={USED[v.us]}></span>{/if}
                    </button>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </div>
      </section>
    {/each}
  </div>

  <aside class="card" id="card" aria-live="polite" style="--c:var({C[cur.b.c]})">
    <div class="hd"><Icon k={cur.v.ic} size={30} /><div><b>{cur.v.n}</b><span class="where">{cur.b.h} · {cur.g}</span></div></div>
    {#if cur.v.us}<span class="tag {cur.v.us}">{USED[cur.v.us]}</span>{/if}
    <p>{cur.v.d}</p>
    <div class="ov"><span class="sc big {tone(avg(cur.v))}">{avg(cur.v).toFixed(1)}</span><span>overall, out of 5<br /><small>average of the six scores</small></span></div>
    <div class="bars">
      {#each CRIT as [, n, plain], i}
        <span title={plain} class:on={lens === i}>{n}</span><span class="tr"><i class={tone(cur.v.s[i])} style="width:{cur.v.s[i] * 20}%"></i></span><span class="v">{cur.v.s[i]}</span>
      {/each}
    </div>
    <h3>Ranking in {cur.g.toLowerCase()} · by {lens < 0 ? "overall" : CRIT[lens][1].toLowerCase()}</h3>
    <ol class="rank">
      {#each peers as p}
        <li><button aria-current={p === cur.v ? "true" : undefined} onclick={() => (cur = { ...cur, v: p })}><Icon k={p.ic} size={14} /><span>{p.n}</span><span class="sc {tone(score(p))}">{fmt(score(p))}</span></button></li>
      {/each}
    </ol>
  </aside>
</div></main>

<section class="wrap lead-t">
  <h2>Leaders by category <small>{count} vendors · ranked by {lens < 0 ? "overall score" : CRIT[lens][1].toLowerCase()}</small></h2>
  <div class="tw">
    <table class="t">
      <thead><tr><th>Layer</th><th>Category</th><th>Leader</th><th>Runner-up</th><th>This platform</th></tr></thead>
      <tbody>
        {#each leaders as r}
          <tr style="--c:var({C[r.b.c]})">
            <td class="ly">{r.b.h}</td><td>{r.g}</td>
            <td><button class="cell" onclick={() => pick(r.top, r.b, r.g)}><Icon k={r.top.ic} size={16} />{r.top.n} <span class="sc {tone(score(r.top))}">{fmt(score(r.top))}</span></button></td>
            <td>{#if r.next}<button class="cell" onclick={() => pick(r.next, r.b, r.g)}><Icon k={r.next.ic} size={16} />{r.next.n} <span class="sc {tone(score(r.next))}">{fmt(score(r.next))}</span></button>{/if}</td>
            <td>{#each r.ours as o, i}{#if i}{" · "}{/if}<span class="cell"><span class="dot s-{o.us}"></span>{o.n}</span>{:else}<span class="muted">none</span>{/each}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <p class="note">Scores are our opinion from public information, from 1 to 5, as a starting point for a shortlist: not a benchmark, not a market ranking, and not advice to buy. Check the vendor before deciding; ownership, prices and EU options change often. For the scores that matter to this project (fit with our cloud, budget and rules), see the <a href="tools.html">Tool Scorecard</a>.</p>
</section>
{/if}
