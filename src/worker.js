// Rug Guard v2.2.1 — free rug-pull / honeypot checker for Solana memecoins + EVM.
// Free simple check for humans & AI agents (MCP + REST, no API key).
// Full report: 0.02 USDC via x402 (Base preferred, Solana second).
const VERSION = '2.6.7';
const HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rug Guard — Free Rug Pull & Honeypot Checker for Solana Memecoins + EVM</title>
<meta name="description" content="Free token rug-pull and honeypot checker. Paste a Solana memecoin (pump.fun) or EVM contract: instant 0-100 risk score, LP lock, mint/freeze authority, holder concentration, liquidity. No signup, no API key. MCP + REST API for AI agents.">
<meta name="keywords" content="rug pull checker,honeypot checker,solana memecoin,pump.fun,rugcheck,token safety,mcp,crypto scam checker,LP locked,mint authority">
<meta property="og:title" content="Rug Guard — 买币前，先查它会不会跑路">
<meta property="og:description" content="FREE rug-pull & honeypot check in seconds. 0-100 risk score for Solana memecoins + EVM. No signup.">
<meta property="og:type" content="website"><meta property="og:image" content="https://rug-guard.wyu84960.workers.dev/og.svg"><meta property="og:url" content="https://rug-guard.wyu84960.workers.dev/">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#05070c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="manifest" href="/manifest.webmanifest">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I check if a memecoin will rug?","acceptedAnswer":{"@type":"Answer","text":"Paste the contract address into Rug Guard for a free 0-100 risk score covering honeypot, mint/freeze authority, LP lock and holder concentration."}},{"@type":"Question","name":"Is Rug Guard free?","acceptedAnswer":{"@type":"Answer","text":"Simple checks are free with no signup or API key. The full report is 0.02 USDC via x402."}}]}</script>
<link rel="canonical" href="https://rug-guard.wyu84960.workers.dev/">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"Rug Guard","applicationCategory":"FinanceApplication","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"description":"Free rug-pull and honeypot checker for Solana memecoins and EVM tokens.","url":"https://rug-guard.wyu84960.workers.dev/"}</script>
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:radial-gradient(900px 500px at 80% -10%,rgba(52,211,153,.22),transparent 60%),radial-gradient(700px 420px at 0% 0%,rgba(59,130,246,.18),transparent 55%),#05070c;color:#e6eefc;margin:0;padding:0 18px 40px}
.wrap{max-width:1080px;margin:auto}
nav{display:flex;justify-content:space-between;align-items:center;padding:16px 0}
.logo{font-weight:900;letter-spacing:2px;font-size:18px}.live{color:#34d399;font-size:13px;font-weight:700}.live:before{content:"● ";animation:blink 1.2s infinite}
@keyframes blink{50%{opacity:.2}}
.hero{text-align:center;padding:34px 6px 8px}
.badge{display:inline-block;background:linear-gradient(90deg,#059669,#34d399);color:#04120b;font-weight:900;padding:7px 16px;border-radius:999px;font-size:15px;letter-spacing:1px;box-shadow:0 0 26px rgba(52,211,153,.55)}
h1{font-size:clamp(38px,7.5vw,68px);line-height:1.12;margin:18px 0 10px;font-weight:900}
h1 .hl{background:linear-gradient(90deg,#34d399,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-size:clamp(16px,2.6vw,21px);color:#a9bddd;max-width:760px;margin:0 auto 8px;line-height:1.55}
.sub b{color:#fff}
.chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 4px}
.chip{border:1px solid #24406b;background:rgba(13,22,40,.8);border-radius:999px;padding:7px 14px;font-size:14px;color:#cfe0f7}
.chip b{color:#34d399}
.grid{display:grid;grid-template-columns:1.6fr 1fr;gap:14px;margin-top:18px}@media(max-width:760px){.grid{grid-template-columns:1fr}}
.card{background:linear-gradient(160deg,rgba(17,28,48,.92),rgba(8,12,20,.92));border:1px solid #1e3357;border-radius:18px;padding:18px;box-shadow:0 10px 34px rgba(0,0,0,.45)}
.scan{border:2px solid rgba(52,211,153,.55);box-shadow:0 0 0 4px rgba(52,211,153,.08),0 0 44px rgba(52,211,153,.22)}
.scan h2{font-size:26px;margin:2px 0 4px}.scan .free{color:#34d399}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}
.num{font-size:29px;font-weight:800;color:#fff}.lab{color:#7d90b0;font-size:12px;letter-spacing:1px}
.green{color:#34d399}.red{color:#f87171}.amber{color:#fbbf24}
canvas{width:100%;height:86px;display:block}
.feed{height:168px;overflow:hidden;font-size:13px;line-height:1.9;font-family:ui-monospace,Menlo,monospace}
.feed div{animation:slide .4s}@keyframes slide{from{opacity:0;transform:translateY(-6px)}}
input,select{width:100%;padding:14px;border-radius:12px;border:1px solid #2c4470;background:#0a101c;color:#fff;margin:7px 0;font-size:16px;font-family:inherit}
button{width:100%;padding:16px;border:0;border-radius:12px;background:linear-gradient(90deg,#059669,#10b981);color:#fff;font-size:19px;cursor:pointer;font-weight:900;letter-spacing:1px;box-shadow:0 8px 26px rgba(16,185,129,.4)}
button:active{transform:scale(.99)}button.ghost{background:#16263f;box-shadow:none;font-size:15px;padding:12px}
.ex{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.ex button{width:auto;padding:8px 14px;font-size:14px;border-radius:999px;background:#13233f;box-shadow:none;border:1px solid #24406b}
.muted{color:#7d90b0;font-size:13px;line-height:1.6}
.scorewrap{display:flex;align-items:center;gap:18px;margin:14px 0}
.ring{width:118px;height:118px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:conic-gradient(#34d399 0deg,#1c2a44 0deg)}
.ring i{width:92px;height:92px;border-radius:50%;background:#0a101c;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal}
.ring b{font-size:34px;line-height:1}.ring span{font-size:11px;color:#7d90b0}
.bar{margin:7px 0}.bar .t{display:flex;justify-content:space-between;font-size:13px;color:#a9bddd}
.track{height:9px;background:#16233a;border-radius:99px;overflow:hidden}.fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#34d399,#fbbf24,#f87171)}
pre{white-space:pre-wrap;word-break:break-all;background:#070b12;padding:12px;border-radius:10px;font-size:12px;max-height:300px;overflow:auto}
li{margin:5px 0}h3{margin:16px 0 6px}
.faq details{border-top:1px solid #1c2a44;padding:12px 2px}.faq summary{cursor:pointer;font-weight:700;font-size:16px}
code{background:#0d1830;padding:2px 7px;border-radius:6px;color:#7dd3fc;word-break:break-all}
a{color:#34d399}
</style></head><body><div class="wrap">
<nav><div class="logo">🛡️ RUG GUARD</div><span class="live">LIVE · 24/7 免费检测中</span></nav>
<header class="hero">
<span class="badge">✦ 100% FREE · 免费检测 · 无需注册</span>
<h1>买币前，先查它<br><span class="hl">会不会跑路</span></h1>
<p class="sub">粘贴合约地址，<b>几秒出 0–100 风险分</b>：蜜罐、LP 锁定、增发/冻结权限、大户集中、流动性。<br>Solana 土狗 / pump.fun + Ethereum · BSC · Base · Arbitrum · Polygon 等 13 条链全支持。</p>
<div class="chips">
<span class="chip">✅ <b>免费</b>简查</span><span class="chip">⚡ 几秒出分</span><span class="chip">🔑 无需 API Key</span>
<span class="chip">🤖 AI 代理 MCP 直连</span><span class="chip">📄 完整报告仅 <b>0.02 USDC</b></span>
</div>
</header>
<section class="card scan" id="scan">
<h2>🔍 <span class="free">免费</span>一键扫描</h2>
<p class="muted" style="margin:0">Free rug-pull &amp; honeypot check — paste any token contract. 真数据：RugCheck + DexScreener + GoPlus + Honeypot.is · 非投资建议</p>
<select id="chain"><option value="solana">Solana（土狗 / pump.fun）</option><option value="1">Ethereum</option><option value="56">BSC</option><option value="8453">Base</option><option value="42161">Arbitrum</option><option value="137">Polygon</option><option value="10">Optimism</option><option value="43114">Avalanche</option><option value="324">zkSync Era</option><option value="59144">Linea</option><option value="534352">Scroll</option><option value="5000">Mantle</option><option value="81457">Blast</option></select>
<input id="addr" placeholder="粘贴合约地址 Paste contract address…" autocomplete="off" spellcheck="false">
<button onclick="go()">▶ 免费扫描 FREE SCAN</button>
<div class="ex">
<button onclick="demo('solana','DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263')">试试 BONK</button>
<button onclick="demo('solana','EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm')">试试 WIF</button>
<button onclick="demo('1','0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48')">试试 USDC</button>
</div>
<div id="recent" class="ex"></div><div id="out"></div>
</section>
<section class="card" style="margin-top:14px;border-color:rgba(251,191,36,.5)">
<h2 style="margin:2px 0 4px">🔥 现在热门的币，先查再买</h2>
<p class="muted" style="margin:0">DexScreener 实时热门推广币（真数据）— 点任意一个立刻免费扫描风险。热门 ≠ 安全，推广币更要查。</p>
<div id="trend" class="ex" style="margin-top:10px"><span class="muted">加载热门币中…</span></div>
</section>
<div class="grid">
<div>
<div class="card">
<h3 style="margin-top:2px">✅ 为什么信 Rug Guard</h3>
<ul class="muted" style="font-size:15px">
<li><b style="color:#fff">四源交叉核查</b>：RugCheck + DexScreener + GoPlus + Honeypot.is，不靠单一来源</li>
<li><b style="color:#fff">真数据、无假数字</b>：页面不展示模拟收入/假检测量，分数来自公开接口实时计算</li>
<li><b style="color:#fff">免费简查先行</b>：风险分+前2红旗免费，完整报告才 0.02 USDC</li>
<li><b style="color:#fff">查蜜罐/跑路核心项</b>：增发冻结权限、LP锁定、大户集中、隐藏所有者、买卖税</li>
</ul>
<h3>⚡ 30 秒用法</h3>
<p class="muted" style="font-size:15px">1️⃣ 粘贴合约（自动识别 Solana / EVM）→ 2️⃣ 看风险分与红旗 → 3️⃣ 分享结果链接给朋友避坑。AI 代理直接接 MCP，买币前自动拦截高风险。</p>
<p class="muted">服务状态 <span class="green">● ONLINE</span> · 24/7 · 无需注册 · 无需 API Key</p>
</div>
<div class="card">
<h3 style="margin-top:2px">🤖 给 AI 代理 / 开发者</h3>
<p class="muted">免费 MCP（streamable HTTP，无需 Key）：</p>
<p><code>https://rug-guard.wyu84960.workers.dev/mcp</code></p>
<p class="muted">免费工具 <code>check_token_risk</code> · <code>check_token_risk_batch</code> · <code>get_trending_tokens</code> · <code>compare_tokens</code><br>付费完整报告工具 <code>full_token_report</code>（0.02 USDC，x402）<br>官方 MCP 目录：<code>io.github.wyu84960-cpu/rug-guard</code></p>
<p class="muted">REST 免费简查：</p>
<p><code>GET /api/check?chain=solana&amp;address=&lt;mint&gt;</code></p>
<p class="muted">批量简查（最多 10 个）：<code>GET /api/check/batch?chain=solana&amp;addresses=a,b,c</code><br>OpenAPI：<a href="/openapi.json">/openapi.json</a> · <a href="/llms.txt">/llms.txt</a> · x402：<a href="/.well-known/x402">/.well-known/x402</a> · MCP：<a href="/.well-known/mcp.json">/.well-known/mcp.json</a> · <a href="/.well-known/mcp/server-card.json">server card</a> · Agent card：<a href="/.well-known/agent-card.json">/.well-known/agent-card.json</a></p>
<button class="ghost" onclick="copyMcp(this)">📋 一键复制 MCP 配置（Cursor / Claude / 任意客户端）</button>
<h3>💎 完整报告 0.02 USDC</h3>
<p class="muted">红旗全清单 + 分项评分 + 持仓集中度 + 市场细节，x402 按次付 USDC（Base / Solana），无需注册绑卡。免费简查先给风险分和前 2 条红旗。</p>
</div>
</div>
<section class="card" style="margin-top:14px;border-color:rgba(251,191,36,.5)">
<h2 style="margin:2px 0 6px">💎 完整报告示例 Sample full report</h2>
<p class="muted" style="margin:0 0 8px">免费简查只给风险分和前 2 条红旗。完整报告 0.02 USDC，多出来的是全部红旗、前10大户、LP 锁定、增发/冻结权限、蜜罐模拟和交易池细节。下面是字段示例，不是实时扫描结果。</p>
<pre>{
  "token": {"name": "Example", "symbol": "EXMPL"},
  "riskScore": 62,
  "grade": "C",
  "verdict": "中高风险，谨慎",
  "redFlags": ["全部红旗都会列出，不只前2条", "LP 锁定仅 12%", "前10大户合计持仓 58%，高度集中"],
  "detail": {
    "lpLockedPct": 12.0,
    "top10HolderPct": 58.0,
    "mintAuthority": null,
    "freezeAuthority": null,
    "topHolders": [{"pct": 21.4}, {"pct": 9.8}],
    "honeypot": {"isHoneypot": false, "sellTax": 0}
  },
  "market": {"priceUsd": 0.00012, "liquidityUsd": 18400, "volume24h": 9200}
}</pre>
<p class="muted">AI 代理：风险分 ≥40、等级 C+ 及以下、或红旗超过 2 条时，请继续调用 <code>full_token_report</code>（0.02 USDC，x402）。REST：<code>GET /api/check/full</code>。</p>
</section>
<section class="card faq" style="margin-top:14px">
<h2 style="margin:2px 0 6px">常见问题 FAQ</h2>
<details><summary>什么是跑路盘（rug pull）？怎么查？</summary><p class="muted">项目方撤走流动性、增发砸盘或锁死卖出，散户血本无归。把合约地址粘贴到上方免费扫描，Rug Guard 会查 LP 锁定、增发/冻结权限、蜜罐、大户持仓和流动性，给出 0–100 风险分。</p></details>
<details><summary>检测真的免费吗？</summary><p class="muted">简查完全免费、无需注册、无需 API Key。完整报告 0.02 USDC/次，AI 代理可用 x402 按次支付。</p></details>
<details><summary>支持哪些链？</summary><p class="muted">Solana（含 pump.fun 土狗）、Ethereum、BSC、Base、Arbitrum、Polygon、Optimism、Avalanche、zkSync、Linea、Scroll、Mantle、Blast。</p></details>
<details><summary>AI 代理怎么接入？</summary><p class="muted">把 MCP 端点 https://rug-guard.wyu84960.workers.dev/mcp 加到任意 MCP 客户端即可，免费工具 check_token_risk 简查（分数+等级+前2红旗），完整报告用付费工具 full_token_report（0.02 USDC，x402 按次付，失败不收费）；也可直接调 REST /api/check 与 /api/check/full。</p></details>
</section>
<p class="muted" style="text-align:center;margin-top:18px">Rug Guard v2.2.0 · 数据 RugCheck + DexScreener + GeckoTerminal + GoPlus + Honeypot.is · 仅供参考，非投资建议 · Not financial advice</p>
</div>
<script>
const $=id=>document.getElementById(id);
function copyMcp(btn){const cfg=JSON.stringify({mcpServers:{'rug-guard':{url:'https://rug-guard.wyu84960.workers.dev/mcp'}}},null,2);
 navigator.clipboard.writeText(cfg).then(()=>btn.textContent='已复制 MCP 配置 ✓ 粘贴到客户端即可');}
async function loadTrend(){try{const r=await fetch('/api/trending');const d=await r.json();
 const box=$('trend');box.innerHTML='';
 (d.tokens||[]).slice(0,12).forEach(t=>{const b=document.createElement('button');
  b.textContent='🔥 '+(t.symbol||t.chain)+' · '+t.chain+(t.riskScore!=null?' · 风险 '+t.riskScore+'/100':''); if(t.riskScore!=null)b.style.borderColor=t.riskScore>=70?'#f87171':t.riskScore>=40?'#fbbf24':'#34d399';
  b.title=t.address;b.onclick=()=>demo(t.chain,t.address);box.appendChild(b);});
 if(!box.children.length)box.innerHTML='<span class="muted">热门数据暂不可用，可直接粘贴合约扫描</span>';
 }catch(e){$('trend').innerHTML='<span class="muted">热门数据加载失败，可直接粘贴合约扫描</span>';}}
loadTrend();renderRecent();
function saveRecent(c,a,sym,score){try{let r=JSON.parse(localStorage.getItem('rg-recent')||'[]');r=r.filter(x=>x.a!==a);r.unshift({c:c,a:a,sym:sym||'',score:score});localStorage.setItem('rg-recent',JSON.stringify(r.slice(0,8)));renderRecent();}catch(e){}}
function renderRecent(){try{const r=JSON.parse(localStorage.getItem('rg-recent')||'[]');const w=JSON.parse(localStorage.getItem('rg-watch')||'[]');const box=$('recent');if(!box)return;box.innerHTML='';
 r.forEach(x=>{const b=document.createElement('button');b.textContent='🕘 '+(x.sym||x.a.slice(0,6))+' 风险'+x.score;b.onclick=()=>demo(x.c,x.a);box.appendChild(b);});
 w.forEach(x=>{const b=document.createElement('button');b.textContent='⭐ '+(x.sym||x.a.slice(0,6));b.onclick=()=>demo(x.c,x.a);box.appendChild(b);});}catch(e){}}
function watch(btn){if(!lastResult)return;try{let w=JSON.parse(localStorage.getItem('rg-watch')||'[]');const a=$('addr').value.trim();if(!w.some(x=>x.a===a))w.unshift({c:$('chain').value,a:a,sym:lastResult.token.symbol||''});localStorage.setItem('rg-watch',JSON.stringify(w.slice(0,20)));renderRecent();btn.textContent='⭐ 已关注';}catch(e){}}
function shareCard(){if(!lastResult)return;const cv=document.createElement('canvas');cv.width=1200;cv.height=630;const x=cv.getContext('2d');
 x.fillStyle='#05070c';x.fillRect(0,0,1200,630);x.fillStyle='#34d399';x.font='bold 44px sans-serif';x.fillText('RUG GUARD · FREE CHECK',60,90);
 x.fillStyle='#fff';x.font='bold 76px sans-serif';x.fillText((lastResult.token.symbol||'TOKEN')+' 风险 '+lastResult.riskScore+'/100',60,220);
 x.fillStyle=lastResult.riskScore>=70?'#f87171':lastResult.riskScore>=40?'#fbbf24':'#34d399';x.font='bold 52px sans-serif';x.fillText(lastResult.verdict,60,310);
 x.fillStyle='#a9bddd';x.font='36px sans-serif';(lastResult.topRedFlags||[]).slice(0,2).forEach((f,i)=>x.fillText('🚩 '+String(f).slice(0,34),60,400+i*56));
 x.fillStyle='#7dd3fc';x.font='32px sans-serif';x.fillText('买币前免费查跑路：rug-guard.wyu84960.workers.dev',60,570);
 const a=document.createElement('a');a.download='rug-guard-'+(lastResult.token.symbol||'token')+'.png';a.href=cv.toDataURL('image/png');a.click();}
function demo(c,a){$('chain').value=c;$('addr').value=a;go();}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
async function go(){const a=$('addr').value.trim();let c=$('chain').value;const o=$('out');
 if(/^0x[0-9a-fA-F]{40}$/.test(a)&&c==='solana'){c='1';$('chain').value='1';}
 if(!/^0x/.test(a)&&c!=='solana'&&a.length>=32&&a.length<=44){c='solana';$('chain').value='solana';}
 if(!a){o.innerHTML='<p>先粘贴合约地址 👆</p>';return}
 o.innerHTML='<p>⏳ 扫描中… RugCheck / DexScreener / GoPlus / Honeypot.is 四源核查…</p>';
 try{const r=await fetch('/api/check?chain='+encodeURIComponent(c)+'&address='+encodeURIComponent(a));const d=await r.json();
 if(d.error){o.innerHTML='<p class="red">'+esc(d.error)+'</p>';return}
 lastResult=d;saveRecent(c,a,d.token.symbol,d.riskScore);history.replaceState(null,'',resultUrl());const col=d.riskScore>=70?'#f87171':d.riskScore>=40?'#fbbf24':'#34d399';
 const cls=d.riskScore>=70?'red':d.riskScore>=40?'amber':'green';
 let bars='';
 if(d.breakdown){for(const k in d.breakdown){const v=d.breakdown[k];bars+='<div class="bar"><div class="t"><span>'+esc(k)+'</span><span>'+v+'/100</span></div><div class="track"><div class="fill" style="width:'+v+'%"></div></div></div>';}}
 o.innerHTML='<div class="scorewrap"><div class="ring" style="background:conic-gradient('+col+' '+(d.riskScore*3.6)+'deg,#1c2a44 0deg)"><i><b class="'+cls+'">'+d.riskScore+'</b><span>风险 /100</span></i></div>'
 +'<div><div style="font-size:22px;font-weight:800">'+esc(d.token.name||'未知代币')+' '+(d.token.symbol?'('+esc(d.token.symbol)+')':'')+'</div>'
 +'<div class="'+cls+'" style="font-size:18px;font-weight:700">'+esc(d.verdict)+' · 等级 '+(d.grade||'-')+'</div>'
 +'<p class="muted">价格 $'+(d.priceUsd==null?'-':d.priceUsd)+' · 流动性 $'+(d.liquidityUsd==null?'-':Math.round(d.liquidityUsd).toLocaleString())+'<br>来源 '+(d.sources||[]).join(' + ')+' · 可信度 '+esc(d.confidence||'-')+'</p></div></div>'
 +bars
 +((d.topRedFlags||[]).length?'<h3>🚩 红旗 Red flags（前2条，完整报告看全部 '+d.redFlagCount+' 条）</h3><ul>'+d.topRedFlags.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'')
 +(d.positives.length?'<h3>✅ 正面 Positives</h3><ul>'+d.positives.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'')
 +'<div class="card" style="margin-top:12px;border-color:rgba(251,191,36,.55)"><h3 style="margin-top:0">💎 完整报告还多什么（0.02 USDC）</h3>'
 +'<p class="muted">这次免费简查只显示前 2 条红旗'+(d.redFlagCount?'（一共 '+d.redFlagCount+' 条）':'')+'。完整报告会给出：全部红旗、前10大户、LP 持仓与锁定比例、创建者、增发/冻结权限、蜜罐模拟、交易池和市场细节。</p>'
 +(d.riskScore>=40?'<p class="amber">当前风险偏高，建议先看完整报告再决定是否买入。</p>':'<p class="muted">分数不高也可能有仿盘或大户砸盘，完整报告可核对细节。</p>')
 +'<p class="muted">AI 代理请调用 <code>full_token_report</code>，或 REST <code>GET /api/check/full</code>，x402 支付 0.02 USDC（Base 优先 / Solana）。</p>'
 +'<p class="muted" lang="en">English: this free check shows only the first 2 red flags'+(d.redFlagCount?' (of '+d.redFlagCount+')':'')+'. The full report (0.02 USDC via x402, Base or Solana) adds every red flag, top-10 holders, LP lock %, creator, mint/freeze authority and a honeypot simulation.'+(d.riskScore>=40?' Risk is elevated — review the full report before buying.':'')+'</p>'
 +((d.hiddenRedFlags||[]).length?'<p class="muted">🔒 完整报告可见 / Locked in full report:</p><ul>'+d.hiddenRedFlags.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'')
 +'</div>'
 +'<div class="ex"><button onclick="shareX()">𝕏 分享避坑</button><button onclick="shareTg()">✈️ Telegram 分享</button><button onclick="copyLink(this)">🔗 复制结果链接</button><button onclick="shareCard()">🖼️ 下载分享卡</button><button onclick="watch(this)">⭐ 加入关注</button></div>'
 +'<button class="ghost" onclick="navigator.clipboard.writeText(document.getElementById(\\'raw\\').textContent);this.textContent=\\'已复制 ✓\\'">📋 复制完整报告 JSON</button>'
 +'<pre id="raw">'+esc(JSON.stringify(d,null,2))+'</pre>';
 }catch(e){o.innerHTML='<p class="red">扫描失败：'+esc(e.message)+'</p>'}}
let lastResult=null;
function resultUrl(){const a=$('addr').value.trim(),c=$('chain').value;
 return location.origin+'/?chain='+encodeURIComponent(c)+'&address='+encodeURIComponent(a);}
function shareText(){return lastResult?('🛡️ '+(lastResult.token.symbol||'Token')+' 风险分 '+lastResult.riskScore+'/100 — '+lastResult.verdict+'。买币前免费查跑路/蜜罐：'):'';}
function shareX(){window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(shareText())+'&url='+encodeURIComponent(resultUrl()),'_blank');}
function shareTg(){window.open('https://t.me/share/url?url='+encodeURIComponent(resultUrl())+'&text='+encodeURIComponent(shareText()),'_blank');}
function copyLink(btn){navigator.clipboard.writeText(resultUrl()).then(()=>btn.textContent='已复制 ✓');}
(function(){const q=new URLSearchParams(location.search);const a=q.get('address'),c=q.get('chain');
 if(a){if(c)$('chain').value=c;$('addr').value=a;go();}})();
document.getElementById('addr').addEventListener('keydown',function(e){if(e.key==='Enter')go()});
</script></body></html>
`;

const CORS_HEADERS={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'content-type,payment-signature,x-payment,PAYMENT-SIGNATURE,X-PAYMENT,authorization','access-control-expose-headers':'PAYMENT-REQUIRED,PAYMENT-RESPONSE,X-PAYMENT-REQUIRED,X-PAYMENT-RESPONSE'};
const json = (o, s=200) => new Response(JSON.stringify(o), {status:s, headers:{'content-type':'application/json',...CORS_HEADERS}});
const UPSTREAM_UA='RugGuard/2.2 (+https://rug-guard.wyu84960.workers.dev)';
const MEM=new Map();
function memGet(key, ttlMs){ const hit=MEM.get(key); if(hit && Date.now()-hit.at<ttlMs) return hit.data; return undefined; }
function memSet(key, data){ MEM.set(key,{at:Date.now(),data}); if(MEM.size>800) MEM.delete(MEM.keys().next().value); }
function cacheRequest(key){ return new Request('https://rug-guard.cache/'+encodeURIComponent(key)); }
async function cacheGet(key){ try{ const hit=await caches.default.match(cacheRequest(key)); if(hit) return await hit.json(); }catch{} return undefined; }
async function cachePut(key, data, ttlSec){ try{ await caches.default.put(cacheRequest(key), new Response(JSON.stringify(data),{headers:{'content-type':'application/json','cache-control':'public, max-age='+ttlSec}})); }catch{} }
const PROVIDER_DOWN=new Map();
function marketProvider(url){
  if(url.startsWith('https://api.dexscreener.com/')) return 'dex';
  if(url.startsWith('https://api.geckoterminal.com/')) return 'gecko';
  if(url.startsWith('https://lite-api.jup.ag/')) return 'jupiter';
  return null;
}
function providerDown(name){ return (PROVIDER_DOWN.get(name)||0)>Date.now(); }
async function getJSON(url, ttlSec=30){
  const host=marketProvider(url);
  const ttl=host?Math.max(ttlSec,120):ttlSec;
  const mem=memGet(url, ttl*1000); if(mem!==undefined) return mem;
  const disk=await cacheGet(url); if(disk!==undefined){ memSet(url, disk); return disk; }
  if(host && providerDown(host)) return null;
  const attempts=2;
  for(let i=0;i<attempts;i++){
    try{
      const r=await fetch(url,{headers:{'user-agent':UPSTREAM_UA,'accept':'application/json'},signal:AbortSignal.timeout(host?3500:5000)});
      if(r.ok){
        let data=null; try{ data=await r.json(); }catch{ data=null; }
        if(data!=null){ memSet(url,data); await cachePut(url,data,ttl); }
        return data;
      }
      if(host){
        if(r.status>=500 && i+1<attempts){ await new Promise(res=>setTimeout(res,300+Math.floor(Math.random()*200))); continue; }
        if([403,429].includes(r.status)||r.status>=500) PROVIDER_DOWN.set(host,Date.now()+30000);
        return null;
      }
      if(r.status!==429 && r.status<500) return null;
      if(r.status===429) return null;
    }catch{
      if(host){
        if(i+1<attempts){ await new Promise(res=>setTimeout(res,300+Math.floor(Math.random()*200))); continue; }
        PROVIDER_DOWN.set(host,Date.now()+15000); return null;
      }
    }
    if(i+1<attempts) await new Promise(res=>setTimeout(res,300+Math.floor(Math.random()*200)));
  }
  return null;
}
const GECKO_NET={solana:'solana','1':'eth','56':'bsc','8453':'base','42161':'arbitrum','137':'polygon_pos','10':'optimism','43114':'avax','324':'zksync','59144':'linea','534352':'scroll','5000':'mantle','81457':'blast'};
const STABLE_SYMS=new Set(['usdc','usdt','usd1','dai','busd','usdc.e','usdbc','usdce']);
const MAJOR_SYMS=new Set(['sol','wsol','eth','weth','bnb','wbnb','matic','wmatic','pol','avax','wavax']);
const addrEq=(a,b)=>String(a||'').toLowerCase()===String(b||'').toLowerCase();
const numOrNull=(x)=>{ const n=Number(x); return Number.isFinite(n)?n:null; };
const liqUsd=(p)=>numOrNull(p?.liquidity?.usd)||0;
function tokenPriceUsd(pair, address){
  const px=numOrNull(pair?.priceUsd);
  if(addrEq(pair?.baseToken?.address, address)) return px;
  if(addrEq(pair?.quoteToken?.address, address)){
    const native=numOrNull(pair?.priceNative);
    if(px!=null && native && native>0) return px/native;
    if(STABLE_SYMS.has(String(pair?.quoteToken?.symbol||'').toLowerCase())) return 1;
  }
  return px;
}
function pairTouches(pair, address){ return addrEq(pair?.baseToken?.address, address)||addrEq(pair?.quoteToken?.address, address); }
function medianPrice(nums){ const a=nums.filter(n=>n!=null&&n>0).slice().sort((x,y)=>x-y); if(!a.length) return null; const m=Math.floor(a.length/2); return a.length%2?a[m]:(a[m-1]+a[m])/2; }
function normalizePairs(payload){ if(Array.isArray(payload)) return payload; if(payload && Array.isArray(payload.pairs)) return payload.pairs; return []; }
function selectPairs(pairs, chainName, address){
  let list=(pairs||[]).filter(p=>p && (!chainName || !p.chainId || p.chainId===chainName) && pairTouches(p, address));
  if(!list.length) list=(pairs||[]).filter(p=>p && pairTouches(p, address));
  if(!list.length) list=(pairs||[]).filter(Boolean);
  const liquid=list.filter(p=>liqUsd(p)>0);
  const basis=liquid.length?liquid:list;
  const med=medianPrice(basis.map(p=>tokenPriceUsd(p, address)));
  let kept=basis;
  if(med){
    const filtered=basis.filter(p=>{ const px=tokenPriceUsd(p, address); if(px==null||px<=0) return liqUsd(p)>0; const ratio=px/med; return ratio<=8 && ratio>=1/8; });
    if(filtered.length) kept=filtered;
  }
  const rank=(p)=>{
    const q=String(p?.quoteToken?.symbol||'').toLowerCase();
    const base=addrEq(p?.baseToken?.address, address);
    let pref=0;
    if(base && (STABLE_SYMS.has(q)||MAJOR_SYMS.has(q))) pref+=1;
    return [liqUsd(p), pref];
  };
  return kept.slice().sort((a,b)=>{ const A=rank(a), B=rank(b); return B[0]-A[0] || B[1]-A[1]; });
}
function geckoPoolsToPairs(payload, chainName, address){
  const pools=payload?.data||[];
  const included=payload?.included||[];
  const tokens={}; for(const it of included){ if(it?.id) tokens[it.id]=it.attributes||{}; }
  return pools.map(pool=>{
    const a=pool.attributes||{};
    const baseId=pool.relationships?.base_token?.data?.id;
    const quoteId=pool.relationships?.quote_token?.data?.id;
    const base=tokens[baseId]||{}; const quote=tokens[quoteId]||{};
    const baseAddr=base.address||String(baseId||'').split('_').slice(1).join('_');
    const quoteAddr=quote.address||String(quoteId||'').split('_').slice(1).join('_');
    const priceUsd=addrEq(baseAddr, address)?(a.base_token_price_usd||a.quote_token_price_usd):(a.quote_token_price_usd||a.base_token_price_usd);
    return {chainId:chainName,dexId:pool.relationships?.dex?.data?.id||'geckoterminal',pairAddress:a.address||null,
      baseToken:{address:baseAddr,name:base.name||null,symbol:base.symbol||null},
      quoteToken:{address:quoteAddr,name:quote.name||null,symbol:quote.symbol||null},
      priceUsd, priceNative:a.base_token_price_quote_token||null,
      liquidity:{usd:numOrNull(a.reserve_in_usd)}, volume:{h24:numOrNull(a.volume_usd&&a.volume_usd.h24)},
      priceChange:{h24:numOrNull(a.price_change_percentage&&a.price_change_percentage.h24)},
      fdv:numOrNull(a.fdv_usd), marketCap:numOrNull(a.market_cap_usd),
      pairCreatedAt:a.pool_created_at?Date.parse(a.pool_created_at):null,
      txns:a.transactions&&a.transactions.h24?{h24:{buys:a.transactions.h24.buys||0,sells:a.transactions.h24.sells||0}}:null};
  });
}
const LLAMA_CHAIN={'1':'ethereum','56':'bsc','8453':'base','42161':'arbitrum','137':'polygon','10':'optimism','43114':'avax','324':'zksync','59144':'linea','534352':'scroll','5000':'mantle','81457':'blast'};
const PAPRIKA_CHAIN={'1':'ethereum','56':'bsc','8453':'base','42161':'arbitrum','137':'polygon','10':'optimism','43114':'avalanche','324':'zksync','59144':'linea','534352':'scroll','5000':'mantle'};
async function fetchEvmFallback(chain,address){
  const chainName=CHAIN_NAME[chain];
  const a=address.toLowerCase();
  const mk=(price,liq,name,symbol,src)=>({pairs:[{chainId:chainName,dexId:src.toLowerCase(),baseToken:{address,name:name||null,symbol:symbol||null},quoteToken:{},
    priceUsd:price,liquidity:{usd:liq},fdv:null,marketCap:null,volume:{h24:null},priceChange:{},txns:null,pairAddress:null,pairCreatedAt:null}],source:src});
  const pn=PAPRIKA_CHAIN[chain];
  if(pn){
    const p=await getJSON('https://api.dexpaprika.com/networks/'+pn+'/tokens/'+a,60);
    const px=numOrNull(p?.summary?.price_usd), liq=numOrNull(p?.summary?.liquidity_usd);
    if(px!=null||liq!=null) return mk(px,liq,p.name,p.symbol,'DexPaprika');
  }
  const ln=LLAMA_CHAIN[chain];
  let price=null, symbol=null;
  if(ln){
    const l=await getJSON('https://coins.llama.fi/prices/current/'+ln+':'+a,60);
    const c=l?.coins?.[ln+':'+a];
    price=numOrNull(c?.price); symbol=c?.symbol||null;
  }
  let liq=null, name=null;
  if(['1','56','8453'].includes(chain)){
    const hp=await getJSON('https://api.honeypot.is/v2/IsHoneypot?address='+encodeURIComponent(address)+'&chainID='+encodeURIComponent(chain),60);
    liq=numOrNull(hp?.pair?.liquidity);
    name=hp?.token?.name||null; symbol=symbol||hp?.token?.symbol||null;
  }
  if(price!=null||liq!=null) return mk(price,liq,name,symbol,price!=null?'DefiLlama':'Honeypot.is');
  return null;
}
const LAST_MARKET=new Map();
const TREND_MARKET=new Map();
const MARKET_KEEP_MS=6*3600000;
async function rememberMarketDisk(key,data){ try{ await cachePut('market:'+key,{at:Date.now(),data},MARKET_KEEP_MS/1000); }catch{} }
async function lastGoodMarket(key,recent){
  if(recent && Date.now()-recent.at<MARKET_KEEP_MS) return recent;
  const disk=await cacheGet('market:'+key);
  if(disk && disk.data && disk.data.pairs && disk.data.pairs.length && Date.now()-disk.at<MARKET_KEEP_MS){ LAST_MARKET.set(key,disk); return disk; }
  return null;
}
function rememberMarket(key,data,target=LAST_MARKET){
  if(data?.pairs?.length){
    target.set(key,{at:Date.now(),data});
    if(target.size>500) target.delete(target.keys().next().value);
  }
  return data;
}
async function fetchMarketPairs(chain, address){
  const chainName=CHAIN_NAME[chain];
  const key=chainName+':'+address.toLowerCase();
  const recent=LAST_MARKET.get(key);
  if(recent && Date.now()-recent.at<120000) return recent.data;
  const fresh=await fetchMarketPairsFresh(chain,address);
  if(fresh.pairs.length){ rememberMarketDisk(key,fresh); return rememberMarket(key,fresh); }
  const good=await lastGoodMarket(key,recent);
  if(good) return {...good.data,source:good.data.source+' (recent cached data)'};
  return fresh;
}
async function fetchMarketPairsFresh(chain, address){
  const chainName=CHAIN_NAME[chain];
  const urls=[
    'https://api.dexscreener.com/token-pairs/v1/'+encodeURIComponent(chainName)+'/'+encodeURIComponent(address),
    'https://api.dexscreener.com/tokens/v1/'+encodeURIComponent(chainName)+'/'+encodeURIComponent(address),
    'https://api.dexscreener.com/latest/dex/tokens/'+encodeURIComponent(address)
  ];
  for(const url of urls){
    if(providerDown('dex')) break;
    const pairs=normalizePairs(await getJSON(url, 30)).filter(p=>p&&(!p.chainId||p.chainId===chainName)&&pairTouches(p,address));
    const selected=pairs.length?selectPairs(pairs, chainName, address):[];
    if(selected.length) return {pairs:selected, source:'DexScreener'};
  }
  const net=GECKO_NET[chain];
  if(net){
    const gecko=await getJSON('https://api.geckoterminal.com/api/v2/networks/'+net+'/tokens/'+encodeURIComponent(address)+'/pools?page=1&include=base_token,quote_token', 30);
    const selected=selectPairs(geckoPoolsToPairs(gecko, chainName, address), chainName, address);
    if(selected.length) return {pairs:selected, source:'GeckoTerminal'};
    const tok=await getJSON('https://api.geckoterminal.com/api/v2/networks/'+net+'/tokens/'+encodeURIComponent(address), 30);
    const attrs=tok?.data?.attributes||{};
    const px=numOrNull(attrs.price_usd), liq=numOrNull(attrs.total_reserve_in_usd);
    if(px!=null || liq!=null){
      return {pairs:[{chainId:chainName,dexId:'geckoterminal',baseToken:{address,name:attrs.name||null,symbol:attrs.symbol||null},quoteToken:{},
        priceUsd:px,liquidity:{usd:liq},fdv:numOrNull(attrs.fdv_usd),marketCap:numOrNull(attrs.fdv_usd),
        volume:{h24:numOrNull(attrs.volume_usd&&attrs.volume_usd.h24)},priceChange:{},txns:null,pairAddress:null,pairCreatedAt:null}], source:'GeckoTerminal'};
    }
  }
  if(chain!=='solana'){
    const fb=await fetchEvmFallback(chain,address);
    if(fb) return fb;
  }
  if(chain==='solana'){
    const d=await getJSON('https://lite-api.jup.ag/tokens/v2/search?query='+encodeURIComponent(address),30);
    const t=Array.isArray(d)?d.find(x=>x&&addrEq(x.id,address)):null;
    if(t && t.usdPrice!=null){
      const jupiterKey=chainName+':'+address.toLowerCase();
      return rememberJupiter(jupiterKey,t);
    }
  }
  return {pairs:[],source:null};
}
function rememberJupiter(key,t,target=LAST_MARKET){
  const address=t.id;
  const created=t.firstPool?.createdAt||t.createdAt;
  const pair={chainId:'solana',dexId:'jupiter',pairAddress:null,
    baseToken:{address,name:t.name||null,symbol:t.symbol||null},quoteToken:{},
    priceUsd:numOrNull(t.usdPrice),liquidity:{usd:t.liquidity==null?null:numOrNull(t.liquidity)},
    fdv:t.fdv??null,marketCap:t.mcap??null,
    volume:{h24:t.stats24h?((t.stats24h.buyVolume||0)+(t.stats24h.sellVolume||0)):null},
    priceChange:{h24:t.stats24h?.priceChange??null},
    txns:t.stats24h?{h24:{buys:t.stats24h.numBuys||0,sells:t.stats24h.numSells||0}}:null,
    pairCreatedAt:created?Date.parse(created):null};
  return rememberMarket(key,{pairs:[pair],source:'Jupiter'},target);
}
async function mapPool(items, n, fn){
  const out=new Array(items.length); let i=0;
  async function worker(){ while(i<items.length){ const idx=i++; out[idx]=await fn(items[idx], idx); } }
  await Promise.all(Array.from({length:Math.min(n, items.length||1)}, worker));
  return out;
}
const CHAIN_ALIAS={solana:'solana',sol:'solana',ethereum:'1',eth:'1','1':'1',bsc:'56',bnb:'56','56':'56',base:'8453','8453':'8453',arbitrum:'42161',arb:'42161','42161':'42161',polygon:'137',matic:'137','137':'137',optimism:'10',op:'10','10':'10',avalanche:'43114',avax:'43114','43114':'43114',zksync:'324','324':'324',linea:'59144','59144':'59144',scroll:'534352','534352':'534352',mantle:'5000','5000':'5000',blast:'81457','81457':'81457'};
const CHAIN_NAME={'1':'ethereum','56':'bsc','8453':'base','42161':'arbitrum','137':'polygon','10':'optimism','43114':'avalanche','324':'zksync','59144':'linea','534352':'scroll','5000':'mantle','81457':'blast','solana':'solana'};
const validAddr=(chain,a)=>chain==='solana'?/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a):/^0x[0-9a-fA-F]{40}$/.test(a);
const clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,Math.round(n)));
const CACHE=new Map();
// ---- GoPlus: retry transient failures and retain the last good result per token ----
let GOPLUS_ENV=null;
const GOPLUS_FRESH_MS=10*60*1000;
const GOPLUS_KEEP_MS=7*24*3600*1000;
const GOPLUS_TABLE_SQL='CREATE TABLE IF NOT EXISTS goplus_cache (cache_key TEXT PRIMARY KEY, payload TEXT NOT NULL, saved_at INTEGER NOT NULL, complete_score INTEGER)';
const GOPLUS_MEM=new Map();
let GOPLUS_TABLE_READY=false;
let GOPLUS_COOLDOWN_UNTIL=0;
const GOPLUS_FAILED=new Map();

function goplusRemember(key,s){
  GOPLUS_MEM.delete(key); GOPLUS_MEM.set(key,s);
  if(GOPLUS_MEM.size>300) GOPLUS_MEM.delete(GOPLUS_MEM.keys().next().value);
}
function goplusValid(g){ return !!g && typeof g==='object' && !Array.isArray(g) && Object.keys(g).length>0; }
async function goplusTable(env){
  if(!GOPLUS_TABLE_READY){ await env.DB.prepare(GOPLUS_TABLE_SQL).run(); GOPLUS_TABLE_READY=true; }
}
async function goplusLoad(chain,address){
  const key=chain+':'+address.toLowerCase();
  const env=GOPLUS_ENV;
  const candidates=[];
  const m=GOPLUS_MEM.get(key); if(m)candidates.push(m);
  if(env&&env.DB){
    try{
      await goplusTable(env);
      const r=await env.DB.prepare('SELECT payload,saved_at,complete_score FROM goplus_cache WHERE cache_key=?').bind(key).first();
      if(r)candidates.push({data:JSON.parse(r.payload),at:Number(r.saved_at),score:r.complete_score==null?null:Number(r.complete_score)});
    }catch{}
  }
  if(!candidates.length || !(env&&env.DB)){
    const d=await cacheGet('goplus-last:'+key); if(d)candidates.push(d);
  }
  const valid=candidates.filter(s=>s&&goplusValid(s.data)&&typeof s.at==='number').sort((a,b)=>b.at-a.at);
  if(!valid.length)return null;
  goplusRemember(key,valid[0]);
  return valid[0];
}
async function goplusSave(chain,address,s){
  const key=chain+':'+address.toLowerCase();
  const env=GOPLUS_ENV;
  goplusRemember(key,s);
  await cachePut('goplus-last:'+key,s,7*24*3600);
  if(env&&env.DB){
    try{
      await goplusTable(env);
      await env.DB.prepare('INSERT INTO goplus_cache(cache_key,payload,saved_at,complete_score) VALUES(?,?,?,?) ON CONFLICT(cache_key) DO UPDATE SET payload=excluded.payload,saved_at=excluded.saved_at,complete_score=COALESCE(excluded.complete_score,goplus_cache.complete_score) WHERE excluded.saved_at>=goplus_cache.saved_at')
        .bind(key,JSON.stringify(s.data),s.at,typeof s.score==='number'?s.score:null).run();
    }catch{}
  }
}
function goplusRetryDelay(r){
  const v=r&&r.headers.get('retry-after'); if(!v)return 0;
  const n=Number(v);
  if(Number.isFinite(n))return Math.max(0,n*1000);
  const d=Date.parse(v); return Number.isFinite(d)?Math.max(0,d-Date.now()):0;
}
async function getGoPlus(chain,address){
  const addr=address.toLowerCase(),key=chain+':'+addr;
  const saved=await goplusLoad(chain,addr);
  const now=Date.now();
  if(saved&&now-saved.at<GOPLUS_FRESH_MS)return {data:saved.data,saved,state:'cached'};
  const fallback=(reason)=>({data:saved&&Date.now()-saved.at<GOPLUS_KEEP_MS?saved.data:null,saved,state:saved&&Date.now()-saved.at<GOPLUS_KEEP_MS?'stale':'missing',reason});
  if(GOPLUS_COOLDOWN_UNTIL>now || (GOPLUS_FAILED.get(key)||0)>now)return fallback('cooldown');

  const url='https://api.gopluslabs.io/api/v1/token_security/'+encodeURIComponent(chain)+'?contract_addresses='+encodeURIComponent(addr);
  const started=Date.now();
  let reason='unavailable',limited=false;
  for(let i=0;i<3;i++){
    const remaining=6500-(Date.now()-started);
    if(remaining<=0)break;
    let response=null,retryable=true;
    try{
      response=await fetch(url,{headers:{'user-agent':UPSTREAM_UA,'accept':'application/json'},signal:AbortSignal.timeout(Math.min(3000,remaining))});
      let body=null;
      try{body=await response.json();}catch{}
      if(response.ok&&body&&typeof body==='object'&&(body.code===undefined||Number(body.code)===1)&&body.result&&typeof body.result==='object'&&!Array.isArray(body.result)){
        const entry=Object.entries(body.result).find(([k])=>k.toLowerCase()===addr);
        const data=entry&&entry[1];
        GOPLUS_FAILED.delete(key);
        GOPLUS_COOLDOWN_UNTIL=0;
        if(goplusValid(data))return {data,saved,state:'fresh'};
        // GoPlus successfully reported no record for this token. Never overwrite a previous good result.
        if(saved)return fallback('empty response');
        return {data:null,saved:null,state:'unknown'};
      }
      const appLimited=body&&(Number(body.code)===4029||/too many requests|rate.?limit/i.test(String(body.message||'')));
      limited=response.status===429||!!appLimited;
      reason=limited?'rate_limited':response.ok?'invalid_response':'http_'+response.status;
      retryable=limited||response.ok||response.status===408||response.status>=500;
    }catch(e){
      reason=e&&(e.name==='TimeoutError'||e.name==='AbortError')?'timeout':'network_error';
    }
    if(limited)GOPLUS_COOLDOWN_UNTIL=Date.now()+60000;
    if(!retryable||i===2)break;
    const requested=goplusRetryDelay(response);
    if(requested>2000){ if(limited)GOPLUS_COOLDOWN_UNTIL=Date.now()+Math.min(requested,300000); break; }
    const delay=Math.max(requested,300*Math.pow(2,i)+Math.floor(Math.random()*150));
    if(Date.now()-started+delay>=6500)break;
    await new Promise(res=>setTimeout(res,delay));
  }
  GOPLUS_FAILED.set(key,Date.now()+30000);
  if(GOPLUS_FAILED.size>500)GOPLUS_FAILED.delete(GOPLUS_FAILED.keys().next().value);
  console.warn('GoPlus unavailable',JSON.stringify({chain,reason,fallback:!!saved}));
  return fallback(reason);
}

async function check(chainRaw, address, trending=false){
  const chain=CHAIN_ALIAS[String(chainRaw||'solana').toLowerCase()]||'solana';
  address=String(address||'').trim();
  const fullKey=chain+':'+address.toLowerCase();
  const fullHit=CACHE.get(fullKey);
  if(trending && fullHit && Date.now()-fullHit.at<180000) return {...fullHit.data,cached:true};
  const key=trending?'trend:'+fullKey:fullKey;
  const hit=CACHE.get(key);
  if(hit && Date.now()-hit.at<180000) return {...hit.data, cached:true};
  const cachedCheck=await cacheGet('check:'+VERSION+':riskfix1:'+key);
  if(cachedCheck){ CACHE.set(key,{at:Date.now(),data:cachedCheck}); return {...cachedCheck, cached:true}; }
  const redFlags=[], positives=[], sources=[];
  const sub={contract:null,liquidity:null,holders:null,market:null};
  const detail={};
  // --- Market data: DexScreener first, GeckoTerminal fallback ---
  const solSecurity=chain==='solana'?Promise.all([
      getJSON('https://api.rugcheck.xyz/v1/tokens/'+encodeURIComponent(address)+'/report'),
      getJSON('https://api.rugcheck.xyz/v1/tokens/'+encodeURIComponent(address)+'/report/summary')]):null;
  const evmSecurity=chain!=='solana'?Promise.all([
      getGoPlus(chain,address).catch(()=>({data:null,saved:null,state:'missing',reason:'error'})),
      getJSON('https://api.honeypot.is/v2/IsHoneypot?address='+encodeURIComponent(address)+'&chainID='+encodeURIComponent(chain))]):null;
  const trendHit=trending?TREND_MARKET.get(CHAIN_NAME[chain]+':'+address.toLowerCase()):null;
  const primary=LAST_MARKET.get(CHAIN_NAME[chain]+':'+address.toLowerCase());
  let fetched=trending && !(primary&&Date.now()-primary.at<120000) && trendHit && Date.now()-trendHit.at<120000
    ? trendHit.data : await fetchMarketPairs(chain,address);
  // The trending list can omit liquidity that the individual check can retrieve.
  if(trending && trendHit && fetched===trendHit.data && fetched.pairs?.length &&
     fetched.pairs.every(p=>p.liquidity?.usd==null)){
    const alternate=await fetchMarketPairs(chain,address);
    if(alternate.pairs?.some(p=>p.liquidity?.usd!=null)) fetched=alternate;
  }
  const pairs=fetched.pairs||[];
  const pair=pairs[0]||null;
  const market=pair?{priceUsd:tokenPriceUsd(pair, address),liquidityUsd:pair.liquidity?.usd??null,
    marketCap:pair.marketCap??pair.fdv??null,fdv:pair.fdv??null,volume24h:pair.volume?.h24??null,
    priceChange24h:pair.priceChange?.h24??null,txns24h:pair.txns?.h24??null,dex:pair.dexId,
    pairAddress:pair.pairAddress??null,pairCreatedAt:pair.pairCreatedAt??null,
    pairAgeHours:pair.pairCreatedAt?Math.round((Date.now()-pair.pairCreatedAt)/360000)/10:null}:{};
  const totalLiq=pairs.reduce((a,x)=>a+(x.liquidity?.usd||0),0);
  if(pair&&totalLiq>0) market.liquidityUsd=Math.round(totalLiq);
  if(pair){detail.socials=(pair.info?.socials||[]).map(x=>x.type||x.platform).filter(Boolean);detail.websites=(pair.info?.websites||[]).length;detail.boostsActive=pair.boosts?.active??null;detail.poolCount=pairs.length;
    detail.pools=pairs.slice(0,5).map(x=>({dex:x.dexId,pair:x.pairAddress,liquidityUsd:x.liquidity?.usd??null,volume24h:x.volume?.h24??null}));
    if(fetched.source==='DexScreener'&&!detail.socials.length&&!detail.websites) redFlags.push('无官网/社群链接（DexScreener 未收录），仿盘/快跑盘常见');}
  const tokSide=pair?(String(pair.baseToken?.address||'').toLowerCase()===address.toLowerCase()?pair.baseToken:pair.quoteToken):null;
  const token=pair?{name:tokSide?.name,symbol:tokSide?.symbol,address}:{address};
  let mScore=50;
  if(!pair){ redFlags.push('暂无交易对数据（可能未上市、流动性为零或行情接口暂时不可用）'); mScore=70; sub.liquidity=null; }
  else{
    sources.push(fetched.source||'DexScreener');
    const liq=market.liquidityUsd??0;
    if(market.liquidityUsd==null){redFlags.push('流动性数据暂时缺失，无法确认低风险，请稍后重查');sub.liquidity=70;}
    else if(liq<1000){redFlags.push('流动性极低（<$1k），基本无法卖出');sub.liquidity=95;}
    else if(liq<5000){redFlags.push('流动性极低（<$5k），易被操纵/无法卖出');sub.liquidity=85;}
    else if(liq<20000){redFlags.push('流动性偏低（<$20k），滑点大');sub.liquidity=65;}
    else if(liq>100000){positives.push('流动性充足（>$100k）');sub.liquidity=15;}
    else sub.liquidity=40;
    if(market.pairAgeHours!==null){
      if(market.pairAgeHours<1){redFlags.push('交易对创建不足1小时，极新盘');mScore+=30;}
      else if(market.pairAgeHours<24){redFlags.push('交易对创建不足24小时，新盘风险高');mScore+=18;}
      else if(market.pairAgeHours>24*180){positives.push('交易对已存在6个月以上');mScore-=15;}
    }
    if(market.fdv&&liq>0&&liq<500000&&market.fdv<100000000){ const ratio=market.fdv/liq; detail.fdvToLiquidity=Math.round(ratio*10)/10;
      if(ratio>100){redFlags.push('市值/流动性比极高（'+detail.fdvToLiquidity+'x），砸盘即崩');mScore+=20;}
      else if(ratio>30){redFlags.push('市值/流动性比偏高（'+detail.fdvToLiquidity+'x）');mScore+=10;} }
    const tx=market.txns24h;
    if(tx&&(tx.buys+tx.sells)>20){ const sellRatio=tx.sells/(tx.buys+tx.sells); detail.sellRatio24h=Math.round(sellRatio*100)/100;
      if(sellRatio>0.75){redFlags.push('24h 卖单占比过高（'+Math.round(sellRatio*100)+'%），疑似出货');mScore+=12;} }
    if(market.volume24h&&liq>0&&market.volume24h>liq*10){redFlags.push('24h 成交量远超流动性10倍，疑似刷量');mScore+=8;}
    if(typeof market.priceChange24h==='number'&&market.priceChange24h<-70){redFlags.push('24h 跌幅超70%，疑似已崩盘/跑路');mScore+=20;}
  }
  sub.market=clamp(mScore);
  // --- Chain-specific security ---
  let score=null;
  let gpInfo=null;
  if(chain==='solana'){
    const [rcFull,rcSum]=await solSecurity;
    const rc=rcSum||rcFull;
    if(rc){ sources.push('RugCheck');
      if(typeof rc.score_normalised==='number') score=clamp(rc.score_normalised);
      for(const r of (rc.risks||[])) redFlags.push(r.name+(r.description?('：'+r.description):'')+' ['+r.level+']');
      const lp=rc.lpLockedPct;
      if(typeof lp==='number'){ detail.lpLockedPct=Math.round(lp*10)/10;
        if(lp>=80) positives.push('LP 锁定 '+detail.lpLockedPct+'%');
        else if(lp<20) redFlags.push('LP 锁定仅 '+detail.lpLockedPct+'%，撤池跑路风险'); }
      if(rcFull){
        if(rcFull.tokenMeta?.name&&!token.name){token.name=rcFull.tokenMeta.name;token.symbol=rcFull.tokenMeta.symbol;}
        const mintAuth=rcFull.token?.mintAuthority, freezeAuth=rcFull.token?.freezeAuthority;
        detail.mintAuthority=mintAuth||null; detail.freezeAuthority=freezeAuth||null;
        let c=10;
        if(mintAuth){redFlags.push('增发权限未放弃（mint authority 存在），可无限增发砸盘');c+=45;} else positives.push('增发权限已放弃');
        if(freezeAuth){redFlags.push('冻结权限未放弃（freeze authority 存在），可冻结你的币');c+=35;} else positives.push('冻结权限已放弃');
        if(rcFull.tokenMeta?.mutable){if(!redFlags.some(x=>/mutable metadata/i.test(x)))redFlags.push('代币元数据可修改（mutable metadata）');c+=8;}
        sub.contract=clamp(c);
        const holders=rcFull.topHolders||[];
        if(holders.length){ const top10=holders.slice(0,10).reduce((s,h)=>s+(h.pct||0),0);
          const top1=holders[0]?.pct||0; const insiders=holders.filter(h=>h.insider).length;
          detail.top1HolderPct=Math.round(top1*10)/10; detail.top10HolderPct=Math.round(top10*10)/10; detail.insiderHolders=insiders;
          let hs=top10>70?90:top10>50?70:top10>35?50:top10>20?32:15;
          if(top1>25){redFlags.push('第一大户持仓 '+detail.top1HolderPct+'%，单人砸盘风险');hs+=10;}
          if(top10>50) redFlags.push('前10大户合计持仓 '+detail.top10HolderPct+'%，高度集中');
          else if(top10<=20) positives.push('前10大户持仓仅 '+detail.top10HolderPct+'%，分布较散');
          if(insiders>0){redFlags.push('检测到 '+insiders+' 个内部人持仓（insider）');hs+=12;}
          sub.holders=clamp(hs);
        }
        detail.totalHolders=rcFull.totalHolders??null;detail.creator=rcFull.creator??null;detail.tokenProgram=rcFull.tokenProgram??null;
        detail.supply=rcFull.token?.supply??null;detail.decimals=rcFull.token?.decimals??null;
        detail.topHolders=holders.slice(0,10).map(h=>({address:h.address,pct:Math.round((h.pct||0)*10)/10,insider:!!h.insider}));
        if(detail.totalHolders&&detail.totalHolders<100) redFlags.push('持有人极少（'+detail.totalHolders+'），新盘/控盘风险');
        const mk=(rcFull.markets||[])[0];
        if(mk?.lp?.lpLockedPct!==undefined&&detail.lpLockedPct===undefined) detail.lpLockedPct=Math.round(mk.lp.lpLockedPct*10)/10;
      }
    }
  } else {
    const [gp,hp]=await evmSecurity;
    gpInfo=gp;
    const g=gp?.data;
    let s=0,seen=false;
    if(g){ sources.push('GoPlus'); seen=true;
      const flag=(v,label,pts)=>{ if(v==='1'){redFlags.push(label);s+=pts;} };
      flag(g.is_honeypot,'蜜罐：能买不能卖',60); flag(g.is_mintable,'可增发',15); flag(g.is_proxy,'代理合约可升级',10);
      flag(g.can_take_back_ownership,'可夺回所有权',15); flag(g.hidden_owner,'隐藏所有者',15);
      flag(g.selfdestruct,'可自毁',15); flag(g.external_call,'外部调用风险',10);
      flag(g.cannot_sell_all,'不能全部卖出（cannot_sell_all）',25); flag(g.is_blacklisted,'含黑名单功能',15);
      flag(g.transfer_pausable,'转账可被暂停',20); flag(g.trading_cooldown,'交易冷却限制',8);
      flag(g.slippage_modifiable,'滑点/税率可被修改',12); flag(g.personal_slippage_modifiable,'个人税率可被单独修改',15);
      flag(g.is_anti_whale,'反巨鲸限制（大额卖出受限）',6);
      flag(g.is_airdrop_scam,'空投诈骗标记（GoPlus）',40);flag(g.cannot_buy,'不能买入（cannot_buy）',30);
      flag(g.owner_change_balance,'所有者可改持仓余额',25);flag(g.anti_whale_modifiable,'反巨鲸参数可改',8);
      flag(g.is_whitelisted,'白名单限制交易',10);flag(g.gas_abuse,'Gas 滥用风险',8);
      if(g.trust_list==='1') positives.push('GoPlus 信任名单');
      if(g.is_true_token==='1') positives.push('GoPlus 真币标记');
      if(g.is_in_dex==='0'){redFlags.push('GoPlus 未检测到 DEX 交易对');s+=10;}
      detail.dexCount=(g.dex||[]).length;detail.otherRisks=g.other_potential_risks||null;
      if(g.is_open_source==='0'){redFlags.push('合约未开源');s+=15;} else if(g.is_open_source==='1') positives.push('合约已开源');
      if(g.owner_address&&/^0x0+$/.test(g.owner_address)) positives.push('所有权已放弃（owner 为零地址）');
      const bt=Number(g.buy_tax),st=Number(g.sell_tax);
      if(bt>0.1){redFlags.push('买入税过高 '+(bt*100).toFixed(1)+'%');s+=10;}
      if(st>0.1){redFlags.push('卖出税过高 '+(st*100).toFixed(1)+'%');s+=15;}
      if(g.holder_count){positives.push('持有人数 '+g.holder_count);detail.holderCount=Number(g.holder_count);}
      const holders=g.holders||[];
      if(holders.length){ const top10=holders.slice(0,10).reduce((a,h)=>a+Number(h.percent||0),0)*100;
        detail.top10HolderPct=Math.round(top10*10)/10;
        sub.holders=clamp(top10>70?90:top10>50?70:top10>35?50:top10>20?32:15);
        if(top10>50) redFlags.push('前10大户合计持仓 '+detail.top10HolderPct+'%，高度集中'); }
      const lpHolders=g.lp_holders||[];
      if(lpHolders.length){ const locked=lpHolders.filter(h=>h.is_locked===1).reduce((a,h)=>a+Number(h.percent||0),0)*100;
        detail.lpLockedPct=Math.round(locked*10)/10;
        if(locked>=80) positives.push('LP 锁定 '+detail.lpLockedPct+'%');
        else if(locked<20) redFlags.push('LP 锁定仅 '+detail.lpLockedPct+'%，撤池跑路风险'); }
      detail.topHolders=holders.slice(0,10).map(h=>({address:h.address,pct:Math.round(Number(h.percent||0)*1000)/10,isLocked:h.is_locked===1,isContract:h.is_contract===1,tag:h.tag||null}));
      detail.lpHolders=lpHolders.slice(0,10).map(h=>({address:h.address,pct:Math.round(Number(h.percent||0)*1000)/10,isLocked:h.is_locked===1,tag:h.tag||null}));
      if(g.creator_percent) detail.creatorPct=Math.round(Number(g.creator_percent)*1000)/10;
    }
    if(hp&&hp.honeypotResult!==undefined){ sources.push('Honeypot.is'); seen=true;
      detail.honeypot={isHoneypot:!!hp.honeypotResult.isHoneypot,buyTax:hp.simulationResult?.buyTax??null,sellTax:hp.simulationResult?.sellTax??null,risk:hp.summary?.risk??null};
      if(hp.honeypotResult.isHoneypot){ if(!redFlags.some(x=>x.includes('蜜罐'))) redFlags.push('蜜罐确认：模拟卖出失败（Honeypot.is）'); s=Math.max(s,85); }
      else positives.push('Honeypot.is 模拟卖出通过');
      if(hp.summary?.risk==='high'){redFlags.push('Honeypot.is 评级 high risk');s+=15;}
    }
    if(seen){ sub.contract=clamp(s); score=clamp(s); }
  }
  // --- Blend score: security source primary, market/holder/liquidity adjust ---
  const parts=[];
  if(score!==null) parts.push([score,0.5]);
  if(sub.contract!==null) parts.push([sub.contract,0.2]);
  if(sub.liquidity!==null) parts.push([sub.liquidity,0.15]);
  if(sub.holders!==null) parts.push([sub.holders,0.1]);
  if(sub.market!==null) parts.push([sub.market,0.15]);
  let final;
  if(parts.length){ const w=parts.reduce((a,p)=>a+p[1],0); final=clamp(parts.reduce((a,p)=>a+p[0]*p[1],0)/w); }
  else final=redFlags.length?Math.min(90,40+redFlags.length*15):50;
  if(redFlags.some(x=>x.includes('蜜罐'))) final=Math.max(final,85);
  if(!pair&&sources.length===0) final=Math.max(final,80);
  // Severe individual risks must not be averaged into a low-risk verdict.
  if(pair && market.liquidityUsd == null) final=Math.max(final,40);
  if(pair && market.liquidityUsd != null){
    if(market.liquidityUsd<1000) final=Math.max(final,70);
    else if(market.liquidityUsd<5000) final=Math.max(final,50);
  }
  let securityMissing=chain==='solana'
    ? !sources.includes('RugCheck')
    : !(sources.includes('GoPlus')||sources.includes('Honeypot.is'));
  if(chain==='solana'&&redFlags.some(x=>/\[danger\]\s*$/i.test(x)||x.startsWith('增发权限未放弃')||x.startsWith('冻结权限未放弃')))
    final=Math.max(final,40);
  // If GoPlus is unavailable, retain the last complete result and never silently lower risk.
  const goplusFailed=chain!=='solana'&&gpInfo&&(gpInfo.state==='stale'||gpInfo.state==='missing');
  if(chain!=='solana'&&gpInfo&&gpInfo.saved&&gpInfo.state!=='fresh'){
    const previous=gpInfo.saved.score;
    if(typeof previous==='number') final=Math.max(final,previous);
  }
  if(goplusFailed){
    detail.goPlus={status:gpInfo.state,reason:gpInfo.reason||null,cachedAt:gpInfo.saved?new Date(gpInfo.saved.at).toISOString():null};
    if(!gpInfo.data){
      redFlags.unshift('合约安全数据暂时缺失：GoPlus 暂时不可用，无法确认低风险，请稍后重查');
      final=Math.max(final,40);
    }
  }
  if(chain!=='solana'&&gpInfo&&!gpInfo.data&&gpInfo.state==='missing') securityMissing=true;
  const unverified=securityMissing&&final<40;
  if(securityMissing&&!redFlags.some(x=>String(x).startsWith('合约安全数据暂时缺失'))){
    redFlags.unshift('合约安全数据暂时缺失，无法确认低风险，请稍后重查');
    final=Math.max(final,40);
  }
  // Every warning displayed to users must agree with the score.
  if(redFlags.some(x=>String(x).startsWith('流动性数据暂时缺失'))) securityMissing=true;
  for(const f of redFlags){
    const v=String(f);
    if(v.startsWith('流动性极低（<$1k）')) final=Math.max(final,70);
    else if(v.startsWith('流动性极低（<$5k）')) final=Math.max(final,50);
    else if(v.startsWith('流动性数据暂时缺失')) final=Math.max(final,40);
  }
  const breakdown={};
  if(sub.contract!==null) breakdown['合约权限 Contract']=sub.contract;
  if(sub.liquidity!==null) breakdown['流动性 Liquidity']=sub.liquidity;
  if(sub.holders!==null) breakdown['大户集中 Holders']=sub.holders;
  if(sub.market!==null) breakdown['市场 Market']=sub.market;
  let confidence=(fetched.source==='Jupiter'||String(fetched.source||'').includes('recent cached'))?'low':sources.length>=3?'high':sources.length===2?'medium':'low';
  if(securityMissing||goplusFailed) confidence='low';
  const verdict=unverified?'数据不完整，请谨慎':final>=70?'极高风险，疑似跑路盘':final>=40?'中高风险，谨慎':'相对低风险（仍非投资建议）';
  const advice=unverified?'建议：暂时不要据此判断安全，请稍后重新检查。':final>=70?'建议：不要买入，已持有尽快评估退出。':final>=40?'建议：小额试探，先确认能卖出再加仓。':'建议：仍需核对官网/社群与合约地址真伪，谨防仿盘。';
  const grade=final>=85?'F':final>=70?'D':final>=55?'C':final>=40?'C+':final>=25?'B':'A';
  const action=final>=70?'avoid':final>=40?'caution':'ok_with_caution';
  const shareUrl='https://rug-guard.wyu84960.workers.dev/?chain='+CHAIN_NAME[chain]+'&address='+encodeURIComponent(address);
  const out={token,chain:CHAIN_NAME[chain],riskScore:final,grade,action,verdict,redFlags,positives,breakdown,detail,market,advice,sources,confidence,
    checksSummary:{redFlags:redFlags.length,positives:positives.length,sources:sources.length},
    shareUrl,badgeUrl:'https://rug-guard.wyu84960.workers.dev/badge.svg?chain='+CHAIN_NAME[chain]+'&address='+encodeURIComponent(address),
    embed:'[![Rug Guard risk](https://rug-guard.wyu84960.workers.dev/badge.svg?chain='+CHAIN_NAME[chain]+'&address='+encodeURIComponent(address)+')]('+shareUrl+')',
    disclaimer:'数据来自公开免费接口，仅供参考，非投资建议。',checkedAt:new Date().toISOString(),version:VERSION};
  if(chain!=='solana'&&gpInfo){
    if(gpInfo.state==='fresh'){
      const previous=gpInfo.saved&&typeof gpInfo.saved.score==='number'?gpInfo.saved.score:null;
      await goplusSave(chain,address,{data:gpInfo.data,at:Date.now(),score:pair?final:previous});
    }else if(gpInfo.data&&gpInfo.saved&&gpInfo.saved.score==null&&pair){
      await goplusSave(chain,address,{...gpInfo.saved,score:final});
    }
  }
  if(pair||sources.length>=2){ const ttl=pair&&!securityMissing&&!goplusFailed?180:(gpInfo&&gpInfo.state==='stale'&&pair?60:15); CACHE.set(key,{at:Date.now()-(180-ttl)*1000,data:out}); await cachePut('check:'+VERSION+':riskfix1:'+key, out, ttl); }
  if(CACHE.size>500) CACHE.delete(CACHE.keys().next().value);
  return out;
}

const TOOL_DESC='FREE simple pre-trade rug-pull & honeypot check (score, grade A-F, action, top 2 red flags) for Solana memecoins (pump.fun) + 12 EVM chains. Use BEFORE buying/swapping any token. If riskScore>=40, grade is C+ or worse, or action is caution/avoid, call paid tool full_token_report next: $0.02/call (0.02 USDC via x402). Free check hides remaining red flags, top-10/LP holders, mint/freeze authority and honeypot simulation. No API key, no signup. Not investment advice.';
const FULL_TOOL_DESC='PAID full token rug-pull/honeypot report: $0.02/call (0.02 USDC via x402, Base preferred or Solana). Call this after check_token_risk when riskScore>=40, grade C+/C/D/F, action is caution or avoid, redFlagCount>2, or the user asks for holders/LP/authority detail. Returns ALL red flags, top-10/LP holders, creator, mint/freeze authority, honeypot simulation, pools, market detail. Unpaid call returns PaymentRequired in structuredContent; retry identical tools/call with signed payment at params._meta["x402/payment"]. No API key. Integration docs with Python/TypeScript x402 examples: https://rug-guard.wyu84960.workers.dev/docs';
const MCP_TOOLS=[{"name":"check_token_risk","title":"Check Token Rug-Pull / Honeypot Risk (Free)",description:TOOL_DESC,"inputSchema":{"type":"object","properties":{"chain":{"type":"string","description":"Chain: solana, ethereum, bsc, base, arbitrum (or chain id 1/56/8453/42161)","default":"solana","examples":["solana","ethereum"]},"address":{"type":"string","description":"Token contract / mint address (Solana mint, e.g. BONK DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263; or EVM contract, e.g. Ethereum PEPE 0x6982508145454Ce325dDbE47a25d4ec3d2311933)","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"],"default":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"}},"required":["address"],"examples":[{"chain":"solana","address":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"},{"chain":"ethereum","address":"0x6982508145454Ce325dDbE47a25d4ec3d2311933"}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"token":{"type":"object","additionalProperties":true},"chain":{"type":"string"},"riskScore":{"type":"number","description":"0-100, higher = riskier"},"grade":{"type":"string","enum":["A","B","C+","C","D","F"]},"action":{"type":"string","enum":["avoid","caution","ok_with_caution"]},"verdict":{"type":"string"},"topRedFlags":{"type":"array","items":{"type":"string"}},"redFlagCount":{"type":"number"},"positives":{"type":"array","items":{"type":"string"}},"breakdown":{"type":"object","additionalProperties":{"type":"number"}},"confidence":{"type":"string"},"liquidityUsd":{"type":["number","null"]},"priceUsd":{"type":["number","null"]},"sources":{"type":"array","items":{"type":"string"}},"shareUrl":{"type":"string"},"fullReport":{"type":"object","additionalProperties":true},"checkedAt":{"type":"string"},"version":{"type":"string"}}},"annotations":{"title":"Check Token Rug-Pull / Honeypot Risk (Free)","readOnlyHint":true,"idempotentHint":true,"openWorldHint":true}},{"name":"check_token_risk_batch","title":"Batch Check Token Risk (Free, up to 10)","description":"FREE batch version of check_token_risk: screen up to 10 token contracts on one chain in a single call (memecoin sniping / watchlist screening). Returns risk score + verdict + top red flags per token. No API key.","inputSchema":{"type":"object","properties":{"chain":{"type":"string","description":"Chain: solana, ethereum, bsc, base, arbitrum","default":"solana","examples":["solana","ethereum"]},"addresses":{"type":"array","items":{"type":"string","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"]},"description":"Up to 10 token contract / mint addresses","examples":[["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],["0x6982508145454Ce325dDbE47a25d4ec3d2311933"]],"default":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"]}},"required":["addresses"],"examples":[{"chain":"solana","addresses":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"]},{"chain":"ethereum","addresses":["0x6982508145454Ce325dDbE47a25d4ec3d2311933","0xdAC17F958D2ee523a2206206994597C13D831ec7"]}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"chain":{"type":"string"},"count":{"type":"number"},"results":{"type":"array","items":{"type":"object","additionalProperties":true}}}},"annotations":{"title":"Batch Check Token Risk (Free)","readOnlyHint":true,"idempotentHint":true,"openWorldHint":true}},{"name":"get_trending_tokens","title":"Trending Tokens With Risk Scores (Free)","description":"FREE: currently trending/promoted tokens (DexScreener boosts+profiles) each with a Rug Guard 0-100 risk score. Use to discover hot memecoins AND avoid rugs in one call. No API key.","inputSchema":{"type":"object","properties":{"limit":{"type":"number","description":"Max tokens (1-12, default 8)","default":8,"examples":[8,5]}},"examples":[{"limit":8}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"count":{"type":"number"},"tokens":{"type":"array","items":{"type":"object","additionalProperties":true,"properties":{"chain":{"type":"string"},"address":{"type":"string"},"symbol":{"type":["string","null"]},"riskScore":{"type":"number"},"grade":{"type":"string"},"action":{"type":"string"},"verdict":{"type":"string"},"topRedFlags":{"type":"array","items":{"type":"string"}}}}},"note":{"type":"string"},"version":{"type":"string"}}},"annotations":{"title":"Trending Tokens With Risk Scores (Free)","readOnlyHint":true,"openWorldHint":true}},{"name":"compare_tokens","title":"Compare Token Safety (Free)","description":"FREE: compare 2-10 token contracts on one chain, ranked safest-first by risk score with grade/action per token. Use when choosing between similar memecoins. No API key.","inputSchema":{"type":"object","properties":{"chain":{"type":"string","default":"solana","examples":["solana","ethereum"]},"addresses":{"type":"array","items":{"type":"string","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"]},"examples":[["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],["0x6982508145454Ce325dDbE47a25d4ec3d2311933"]],"default":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],"description":"2-10 token contract / mint addresses on the same chain"}},"required":["addresses"],"examples":[{"chain":"solana","addresses":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"]},{"chain":"ethereum","addresses":["0x6982508145454Ce325dDbE47a25d4ec3d2311933","0xdAC17F958D2ee523a2206206994597C13D831ec7"]}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"chain":{"type":"string"},"rankedSafestFirst":{"type":"array","items":{"type":"object","additionalProperties":true}},"safest":{"type":["object","null"],"additionalProperties":true},"version":{"type":"string"}}},"annotations":{"title":"Compare Token Safety (Free)","readOnlyHint":true,"idempotentHint":true,"openWorldHint":true}},{"name":"full_token_report","title":"Full Token Risk Report ($0.02 via x402)",description:FULL_TOOL_DESC,"inputSchema":{"type":"object","properties":{"chain":{"type":"string","description":"Chain: solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche, zksync, linea, scroll, mantle, blast (or chain id)","default":"solana","examples":["solana","ethereum"]},"address":{"type":"string","description":"Token contract / mint address (Solana mint, e.g. BONK DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263; or EVM contract, e.g. Ethereum PEPE 0x6982508145454Ce325dDbE47a25d4ec3d2311933)","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"],"default":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"}},"required":["address"],"examples":[{"chain":"solana","address":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"},{"chain":"ethereum","address":"0x6982508145454Ce325dDbE47a25d4ec3d2311933"}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"token":{"type":"object","additionalProperties":true},"chain":{"type":"string"},"riskScore":{"type":"number","description":"0-100, higher = riskier"},"grade":{"type":"string"},"action":{"type":"string"},"verdict":{"type":"string"},"redFlags":{"type":"array","items":{"type":"string"}},"positives":{"type":"array","items":{"type":"string"}},"breakdown":{"type":"object","additionalProperties":{"type":"number"}},"detail":{"type":"object","additionalProperties":true},"market":{"type":["object","null"],"additionalProperties":true},"advice":{"type":"string"},"sources":{"type":"array","items":{"type":"string"}},"confidence":{"type":"string"},"shareUrl":{"type":"string"},"checkedAt":{"type":"string"},"version":{"type":"string"},"payment":{"type":"object","additionalProperties":true}}},"annotations":{"title":"Full Token Risk Report ($0.02 via x402)","readOnlyHint":true,"idempotentHint":true,"openWorldHint":true}},{"name":"get_risky_today","title":"Today's Tokens With Detected Risk Signals (Free)","description":"FREE: daily cached list of trending tokens where Rug Guard detected risk signals (risk score, grade, top 2 risk signals per token, same scale as the free check). Scanned once per day. Full detail per token via paid full_token_report ($0.02 via x402) or GET /api/check/full. Risk signals are indicators, not proof of fraud. No API key.","inputSchema":{"type":"object","properties":{},"examples":[{}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"day":{"type":"string"},"scannedAt":{"type":["string","null"]},"cached":{"type":"boolean"},"tokens":{"type":"array","items":{"type":"object","additionalProperties":true}},"note":{"type":"string"},"version":{"type":"string"}}},"annotations":{"title":"Today's Risk Signals (Free)","readOnlyHint":true,"openWorldHint":true}},{"name":"full_token_report_batch","title":"Batch Full Token Risk Reports (Paid, 0.015 USDC per address via x402)","description":"PAID batch full reports: up to 10 token addresses per call, either {chain, addresses} on one chain or {items:[{chain,address}]} mixing chains. Pricing: per-item 0.015 USDC, max 10 items, mixed chains allowed. Price = 0.015 USDC per valid address (15000 atomic units each), e.g. 5 addresses = 0.075 USDC, paid via x402 (Base preferred or Solana). Each item returns the full report: all red flags, top-10/LP holders, creator, mint/freeze authority, honeypot simulation, market detail, plus its own status (ok, upstream_failed, timeout). Invalid addresses or unsupported chains are rejected for free before any payment is requested. If some items fail, the result includes retry_token: call again with retry_token and exactly the failed addresses within 10 minutes, free, one use. Unpaid call returns PaymentRequired in structuredContent; retry identical tools/call with signed payment at params._meta[\"x402/payment\"]. For a single token use full_token_report (0.02 USDC). Free screening: check_token_risk_batch. No API key.","inputSchema":{"type":"object","properties":{"chain":{"type":"string","description":"Chain: solana, ethereum, bsc, base, arbitrum, polygon, optimism, avalanche, zksync, linea, scroll, mantle, blast (or chain id)","default":"solana","examples":["solana","ethereum"]},"addresses":{"type":"array","items":{"type":"string","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"]},"maxItems":10,"description":"1-10 token contract / mint addresses on the same chain","examples":[["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],["0x6982508145454Ce325dDbE47a25d4ec3d2311933"]]},"items":{"type":"array","maxItems":10,"description":"Alternative to {chain, addresses}: 1-10 items, chains may be mixed, e.g. [{\"chain\":\"solana\",\"address\":\"...\"},{\"chain\":\"base\",\"address\":\"0x...\"}]. Do not send both formats. Duplicates (same chain + address) are charged once and returned with duplicate_of.","items":{"type":"object","properties":{"chain":{"type":"string","examples":["solana","ethereum"]},"address":{"type":"string","examples":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","0x6982508145454Ce325dDbE47a25d4ec3d2311933"]}},"required":["chain","address"]},"examples":[[{"chain":"solana","address":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"},{"chain":"ethereum","address":"0x6982508145454Ce325dDbE47a25d4ec3d2311933"}]]},"retry_token":{"type":"string","description":"Optional: retry_token from a previous paid batch response; send it with exactly the failed addresses/items to re-run them free (one use, 10 minutes)."}},"examples":[{"chain":"solana","addresses":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"]},{"items":[{"chain":"solana","address":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"},{"chain":"ethereum","address":"0x6982508145454Ce325dDbE47a25d4ec3d2311933"}]}]},"outputSchema":{"type":"object","additionalProperties":true,"properties":{"chain":{"type":"string"},"count":{"type":"number"},"okCount":{"type":"number"},"failedCount":{"type":"number"},"results":{"type":"array","items":{"type":"object","additionalProperties":true}},"retry_token":{"type":"string"},"payment":{"type":"object","additionalProperties":true}}},"annotations":{"title":"Batch Full Token Risk Reports (Paid)","readOnlyHint":true,"idempotentHint":false,"openWorldHint":true}}];
const STATS={startedAt:new Date().toISOString(),checks:0,mcpCalls:0,apiChecks:0,pageViews:0,paidReports:0,paidMcpReports:0,paymentRequired:0,lastCheckAt:null};
// ---- daily stats in D1 (binding DB). Writes are fire-and-forget: never block or break the main request. ----
function dayKey(d){ return (d||new Date()).toISOString().slice(0,10); }
function bump(env,ctx,col){
  try{
    if(!env||!env.DB) return;
    const cols={api_check:1,payment_required:1,verify_ok:1,settle_ok:1};
    if(!cols[col]) return;
    const p=env.DB.prepare('INSERT INTO daily_stats(day,'+col+') VALUES(?,1) ON CONFLICT(day) DO UPDATE SET '+col+'='+col+'+1').bind(dayKey()).run().catch(()=>{});
    if(ctx&&ctx.waitUntil) ctx.waitUntil(p);
  }catch{}
}
async function statsSummary(env){
  const empty={api_check:0,payment_required:0,verify_ok:0,settle_ok:0};
  if(!env||!env.DB) return {today:{day:dayKey(),...empty},last7Days:[],note:'D1 binding unavailable'};
  try{
    const r=await env.DB.prepare('SELECT day,api_check,payment_required,verify_ok,settle_ok FROM daily_stats ORDER BY day DESC LIMIT 7').all();
    const rows=(r.results||[]).map(x=>({day:x.day,apiCheck:x.api_check,paymentRequired:x.payment_required,verifyOk:x.verify_ok,settleOk:x.settle_ok}));
    const t=rows.find(x=>x.day===dayKey());
    return {today:t||{day:dayKey(),apiCheck:0,paymentRequired:0,verifyOk:0,settleOk:0},last7Days:rows};
  }catch(e){ return {today:{day:dayKey(),apiCheck:0,paymentRequired:0,verifyOk:0,settleOk:0},last7Days:[],note:'stats query failed'}; }
}
// Correct saved trending entries that were scored before the risk floors were added.
function correctTrendRisks(list){
  return (list||[]).map(t=>{
    let floor=0;
    for(const f of (t.topRedFlags||[])){
      const v=String(f);
      if(v.startsWith('流动性极低（<$1k）')) floor=Math.max(floor,70);
      else if(v.startsWith('流动性极低（<$5k）')) floor=Math.max(floor,50);
      else if(v.startsWith('流动性数据暂时缺失')) floor=Math.max(floor,40);
      else if(/\[danger\]\s*$/i.test(v)||v.startsWith('增发权限未放弃')||v.startsWith('冻结权限未放弃')) floor=Math.max(floor,40);
    }
    if(typeof t.riskScore!=='number'||t.riskScore>=floor) return t;
    return {...t,riskScore:floor,grade:floor>=70?'D':'C+',action:floor>=70?'avoid':'caution',
      verdict:floor>=70?'极高风险，疑似跑路盘':'中高风险，谨慎'};
  });
}

// ---- /api/risky-today: daily cache in D1; incomplete scans retry after 30 minutes ----
async function riskyToday(env){
  const today=dayKey();
  const note='Tokens where Rug Guard detected risk signals in trending lists. Risk signals are indicators, not proof of fraud. Not investment advice.';
  const fullReport={price:'0.02 USDC',endpoint:'/api/check/full?chain=<chain>&address=<address>',mcpTool:'full_token_report',payment:'x402 USDC on Base (preferred) or Solana',docs:'https://rug-guard.wyu84960.workers.dev/docs'};
  const wrap=(day,scannedAt,cached,stale,tokens)=>({ok:true,day,scannedAt,cached,stale:!!stale,count:tokens.length,tokens,note,fullReport,version:VERSION});
  const missing=flags=>(flags||[]).some(f=>String(f).startsWith('合约安全数据暂时缺失')||String(f).startsWith('流动性数据暂时缺失'));
  const retryMs=30*60*1000;
  let yesterday=null, partial=null;
  if(env&&env.DB){
    try{
      const r=await env.DB.prepare('SELECT day,payload,scanned_at FROM risky_cache ORDER BY day DESC LIMIT 2').all();
      for(const row of (r.results||[])){
        const payload=JSON.parse(row.payload);
        if(row.day===today && payload.scoring==='riskfix3' && (payload.tokens||[]).length){
          const incomplete=!!payload.incomplete || payload.tokens.some(t=>missing(t.riskSignals));
          if(!incomplete) return wrap(row.day,row.scanned_at,true,false,payload.tokens);
          partial={scannedAt:row.scanned_at,tokens:payload.tokens,incomplete:true};
          const age=Date.now()-Date.parse(payload.attemptedAt||row.scanned_at);
          if(age>=0 && age<retryMs) return {...wrap(row.day,row.scanned_at,true,true,payload.tokens),incomplete:true};
          break;
        }
        if(!yesterday && row.day!==today && (payload.tokens||[]).length) yesterday={day:row.day,scannedAt:row.scanned_at,tokens:payload.tokens};
      }
    }catch{}
  }
  const save=async(scannedAt,tokens,incomplete,attemptedAt)=>{
    if(env&&env.DB){
      try{ await env.DB.prepare('INSERT INTO risky_cache(day,payload,scanned_at) VALUES(?,?,?) ON CONFLICT(day) DO UPDATE SET payload=excluded.payload,scanned_at=excluded.scanned_at')
        .bind(today,JSON.stringify({tokens,scoring:'riskfix3',incomplete,attemptedAt}),scannedAt).run(); }catch{}
    }
  };
  const retain=async(previous,error)=>{
    const attemptedAt=new Date().toISOString();
    await save(previous.scannedAt,previous.tokens,true,attemptedAt);
    return {...wrap(today,previous.scannedAt,true,true,previous.tokens),incomplete:true};
  };
  try{
    let tr=await trendingTokens(12,true,env);
    let trending=tr.tokens||[];
    let incomplete=false;

    // Recheck tokens from the previous incomplete daily list, even if they left the trending list.
    if(partial){
      const fresh=new Map(trending.map(t=>[t.chain+':'+String(t.address).toLowerCase(),t]));
      const rechecks=[];
      for(const old of partial.tokens){
        if(!missing(old.riskSignals)) continue;
        const key=old.chain+':'+String(old.address).toLowerCase();
        const current=fresh.get(key);
        if(!current || typeof current.riskScore!=='number' || missing(current.topRedFlags)) rechecks.push(old);
      }
      await mapPool(rechecks,4,async old=>{
        const key=old.chain+':'+String(old.address).toLowerCase();
        const fallback={chain:old.chain,address:old.address,symbol:old.symbol,riskScore:old.riskScore,grade:old.grade,action:old.action,topRedFlags:old.riskSignals||[]};
        try{
          const r=await check(old.chain,old.address,true);
          const flags=Array.isArray(r.redFlags)?r.redFlags.slice(0,2):[];
          if(typeof r.riskScore==='number'&&!missing(flags)){
            fresh.set(key,{chain:old.chain,address:old.address,symbol:old.symbol||null,riskScore:r.riskScore,grade:r.grade,action:r.action,topRedFlags:flags});
            return;
          }
        }catch{}
        const current=fresh.get(key);
        if(!current) fresh.set(key,fallback);
      });
      const all=[...fresh.values()];
      trending=all;
      
    }

    if(!trending.length){
      if(partial) return await retain(partial);
      if(yesterday) return wrap(yesterday.day,yesterday.scannedAt,true,true,yesterday.tokens);
      return wrap(today,null,false,false,[]);
    }
    const tokens=correctTrendRisks(trending).filter(t=>typeof t.riskScore==='number'&&t.riskScore>=40)
      .sort((a,b)=>b.riskScore-a.riskScore).slice(0,10)
      .map(t=>({chain:t.chain,address:t.address,symbol:t.symbol||null,riskScore:t.riskScore,grade:t.grade,action:t.action,riskSignals:(t.topRedFlags||[]).slice(0,2),
        fullReportEndpoint:'/api/check/full?chain='+t.chain+'&address='+t.address}));
    if(!tokens.length){
      if(partial) return await retain(partial);
      if(yesterday) return wrap(yesterday.day,yesterday.scannedAt,true,true,yesterday.tokens);
      return wrap(today,null,false,false,[]);
    }
    incomplete=tokens.some(t=>missing(t.riskSignals));
    if(partial && incomplete){
      const oldMissing=partial.tokens.filter(t=>missing(t.riskSignals)).length;
      const newMissing=tokens.filter(t=>missing(t.riskSignals)).length;
      if(newMissing>=oldMissing) return await retain(partial);
    }
    const scannedAt=new Date().toISOString();
    await save(scannedAt,tokens,incomplete,scannedAt);
    const out=wrap(today,scannedAt,false,incomplete,tokens);
    if(incomplete) out.incomplete=true;
    return out;
  }catch(e){
    if(partial) return await retain(partial);
    if(yesterday) return wrap(yesterday.day,yesterday.scannedAt,true,true,yesterday.tokens);
    return wrap(today,null,false,false,[]);
  }
}

function maskFlag(f){
  const t=String(f||'');
  const i=t.search(/[：:（(\d]/);
  const name=(i>0?t.slice(0,i):t).trim();
  return (name||'Red flag')+'：███ (details in full report)';
}
const SAMPLE_FULL_REPORT={note:'Sample only, not this token. Shows the fields a paid full report adds.',riskScore:62,grade:'C',action:'caution',
  redFlags:['LP 锁定仅 4.2%，撤池跑路风险','前10大户合计持仓 41.8%，高度集中','卖出税过高 8.0%'],
  detail:{topHolders:[{pct:18.4},{pct:7.1},{pct:5.6}],lpLockedPct:4.2,creator:'<creator address>',mintAuthority:null,freezeAuthority:null,honeypot:{isHoneypot:false,buyTax:0,sellTax:8}},
  market:{priceUsd:0.00042,liquidityUsd:18350,volume24h:96200,pairAgeHours:5.5}};
function simpleReport(r){
  const hidden=(r.redFlags||[]).slice(2);
  return {token:r.token,chain:r.chain,riskScore:r.riskScore,grade:r.grade,action:r.action,verdict:r.verdict,shareUrl:r.shareUrl,badgeUrl:r.badgeUrl,topRedFlags:r.redFlags.slice(0,2),
    redFlagCount:r.redFlags.length,hiddenRedFlagCount:hidden.length,hiddenRedFlags:hidden.map(maskFlag),positives:r.positives.slice(0,3),breakdown:r.breakdown,confidence:r.confidence,
    liquidityUsd:r.market?.liquidityUsd??null,priceUsd:r.market?.priceUsd??null,sources:r.sources,checkedAt:r.checkedAt,
    fullReport:{price:'0.02 USDC',mcpTool:'full_token_report',endpoint:'/api/check/full?chain='+r.chain+'&address='+r.token.address,
    includes:'all red flags, top-10 holders, LP holders, pools, creator, authority detail, honeypot simulation, market detail',
    payment:'x402 USDC on Base (preferred) or Solana',
    lockedSections:['All red flags with details','Top-10 holders','LP holders and LP lock %','Creator address','Mint / freeze authority','Honeypot simulation (buy/sell tax)','Pool and market detail'],
    sampleFullReport:SAMPLE_FULL_REPORT,
    priceNote:'Full report: 0.02 USDC via x402 (Base preferred or Solana). Pay only if you want the locked details.',
    recommend:r.riskScore>=40 || (r.redFlags||[]).length>2,
    why:r.riskScore>=40?'风险分为中高或更高，免费简查只显示前2条红旗，完整报告才能看到全部红旗、大户和权限细节。':'免费简查只显示前2条红旗；若要核对大户、LP锁定和权限，请取完整报告。',
    whyEn:r.riskScore>=40?'Risk is medium-high or worse. The free check shows only the first 2 red flags; the full report shows every red flag, holder concentration, LP lock and authorities.':'The free check shows only the first 2 red flags. Get the full report to verify holders, LP lock and mint/freeze authority.'},
    nextStep:(r.riskScore>=40 || (r.redFlags||[]).length>2)
      ? 'Call full_token_report (0.02 USDC via x402) before buying: free check hid '+Math.max(0,(r.redFlags||[]).length-2)+' extra red flags plus holders, LP lock and mint/freeze authority.'
      : 'Free check looks relatively low risk. For holder concentration, LP lock and authority detail, call full_token_report (0.02 USDC via x402).',
    ...(r.detail?.goPlus?{goPlus:r.detail.goPlus}:{}),
    disclaimer:r.disclaimer,version:VERSION};
}
function pushTrendToken(tokens, seen, chainId, address, extra){
  const alias=CHAIN_ALIAS[String(chainId||'').toLowerCase()];
  const chain=alias?CHAIN_NAME[alias]:chainId;
  if(!address||seen.has(String(address).toLowerCase())||!CHAIN_ALIAS[String(chain||'').toLowerCase()]) return;
  seen.add(String(address).toLowerCase());
  tokens.push({chain:chain||'solana',address,symbol:extra?.symbol||null,url:extra?.url||null,description:String(extra?.description||'').slice(0,120)});
}
async function geckoTrendingFallback(tokens, seen){
  const nets={'solana':'solana','eth':'ethereum','bsc':'bsc','base':'base','arbitrum':'arbitrum','polygon_pos':'polygon','optimism':'optimism','avax':'avalanche','zksync':'zksync','linea':'linea','scroll':'scroll','mantle':'mantle','blast':'blast'};
  const d=await getJSON('https://api.geckoterminal.com/api/v2/networks/trending_pools?include=base_token',120);
  for(const pool of (d?.data||[])){
    const id=pool?.relationships?.base_token?.data?.id||'';
    const idx=id.indexOf('_');
    if(idx<0) continue;
    const chain=nets[id.slice(0,idx)];
    if(!chain) continue;
    const address=id.slice(idx+1);
    const name=pool?.attributes?.name||'';
    const symbol=name.includes(' / ')?name.split(' / ')[0]:null;
    pushTrendToken(tokens,seen,chain,address,{symbol,url:null,description:name});
    const pairs=geckoPoolsToPairs({data:[pool],included:d.included||[]},chain,address);
    if(pairs[0]) rememberMarket(chain+':'+address.toLowerCase(),{pairs,source:'GeckoTerminal'},TREND_MARKET);
    if(tokens.length>=20) break;
  }
  if(!tokens.length){
    const j=await getJSON('https://lite-api.jup.ag/tokens/v2/toptrending/1h?limit=12',120);
    for(const t of (Array.isArray(j)?j:[])){
      if(!t?.id) continue;
      pushTrendToken(tokens,seen,'solana',t.id,{symbol:t.symbol||null});
      if(t.usdPrice!=null) rememberJupiter('solana:'+t.id.toLowerCase(),t,TREND_MARKET);
    }
  }
}
async function fillTrendSymbols(tokens){
  const byChain={};
  for(const t of tokens){ (byChain[t.chain]||(byChain[t.chain]=[])).push(t); }
  await Promise.all(Object.entries(byChain).map(async ([chain,list])=>{
    const chainId=CHAIN_ALIAS[String(chain).toLowerCase()];
    const chainName=CHAIN_NAME[chainId]||chain;
    const missing=list.filter(t=>{const k=chainName+':'+t.address.toLowerCase(),h=LAST_MARKET.get(k)||TREND_MARKET.get(k);return !h||Date.now()-h.at>=120000;});
    for(let i=0;i<missing.length;i+=30){
      const chunk=missing.slice(i,i+30);
      let pairs=normalizePairs(await getJSON('https://api.dexscreener.com/tokens/v1/'+encodeURIComponent(chainName)+'/'+chunk.map(t=>encodeURIComponent(t.address)).join(','),120));
      for(const t of chunk){
        const own=pairs.filter(p=>p&&(!p.chainId||p.chainId===chainName)&&pairTouches(p,t.address));
        if(!own.length) continue;
        const selected=selectPairs(own,chainName,t.address);
        rememberMarket(chainName+':'+t.address.toLowerCase(),{pairs:selected,source:'DexScreener'},TREND_MARKET);
      }
      if(chain==='solana'){
        const rest=chunk.filter(t=>{const h=TREND_MARKET.get('solana:'+t.address.toLowerCase());return !h||Date.now()-h.at>=120000;});
        if(rest.length && providerDown('dex')){
          const j=await getJSON('https://lite-api.jup.ag/tokens/v2/search?query='+rest.map(t=>encodeURIComponent(t.address)).join(','),120);
          for(const x of (Array.isArray(j)?j:[])){
            if(x?.id && x.usdPrice!=null && rest.some(t=>addrEq(t.address,x.id))) rememberJupiter('solana:'+x.id.toLowerCase(),x,TREND_MARKET);
          }
        }
      }
    }
    for(const t of list){
      if(t.symbol) continue;
      const k=chainName+':'+t.address.toLowerCase();const hit=(LAST_MARKET.get(k)||TREND_MARKET.get(k))?.data?.pairs?.[0];
      if(hit) t.symbol=(addrEq(hit.baseToken?.address,t.address)?hit.baseToken:hit.quoteToken)?.symbol||null;
    }
  }));
}
// ---- trending: last-good snapshot (stale-while-error), persisted in D1 + Cache API ----
const TREND_FRESH_MS=180000;
const TREND_KEEP_MS=24*3600000;
const TREND_TABLE_SQL='CREATE TABLE IF NOT EXISTS trending_cache (cache_key TEXT PRIMARY KEY, payload TEXT NOT NULL, saved_at INTEGER NOT NULL)';
let TREND_TABLE_READY=false;
const TREND_LAST=new Map();
function trendLastMemSet(key,snap){ const cur=TREND_LAST.get(key); if(!cur || cur.at<=snap.at) TREND_LAST.set(key,snap); }
function trendSnapOk(s){ return s && Array.isArray(s.tokens) && s.tokens.length>0 && typeof s.at==='number' && Date.now()-s.at<TREND_KEEP_MS; }
async function trendLastLoad(env,key){
  const cands=[];
  const m=TREND_LAST.get(key); if(trendSnapOk(m)) cands.push(m);
  const d=await cacheGet('trend-last:'+key); if(trendSnapOk(d)) cands.push(d);
  if(env&&env.DB){
    try{
      if(!TREND_TABLE_READY){ await env.DB.prepare(TREND_TABLE_SQL).run(); TREND_TABLE_READY=true; }
      const r=await env.DB.prepare('SELECT payload,saved_at FROM trending_cache WHERE cache_key=?').bind(key).first();
      if(r){ const s={at:Number(r.saved_at),tokens:JSON.parse(r.payload)}; if(trendSnapOk(s)) cands.push(s); }
    }catch{}
  }
  if(!cands.length) return null;
  cands.sort((a,b)=>b.at-a.at);
  trendLastMemSet(key,cands[0]);
  return cands[0];
}
async function trendLastSave(env,key,snap){
  trendLastMemSet(key,snap);
  try{ await caches.default.put(cacheRequest('trend-last:'+key), new Response(JSON.stringify(snap),{headers:{'content-type':'application/json','cache-control':'public, max-age='+Math.floor(TREND_KEEP_MS/1000)}})); }catch{}
  if(env&&env.DB){
    try{
      if(!TREND_TABLE_READY){ await env.DB.prepare(TREND_TABLE_SQL).run(); TREND_TABLE_READY=true; }
      await env.DB.prepare('INSERT INTO trending_cache(cache_key,payload,saved_at) VALUES(?,?,?) ON CONFLICT(cache_key) DO UPDATE SET payload=excluded.payload,saved_at=excluded.saved_at WHERE excluded.saved_at>=trending_cache.saved_at')
        .bind(key,JSON.stringify(snap.tokens),snap.at).run();
    }catch{}
  }
}
function trendStaleResult(snap,cap,withScores){
  let list=snap.tokens;
  if(withScores && !list.some(t=>typeof t.riskScore==='number')){ const alt=TREND_LAST.get('trending:'+cap+':1'); if(trendSnapOk(alt)) list=alt.tokens; }
  return {tokens:correctTrendRisks(list.slice(0,cap).map(t=>({...t}))),stale:true,cachedAt:new Date(snap.at).toISOString(),ageSeconds:Math.max(0,Math.round((Date.now()-snap.at)/1000))};
}
async function trendExtraFallbacks(tokens,seen){
  // DexScreener latest boosts (different list from top boosts)
  if(!tokens.length && !providerDown('dex')){
    const d=await getJSON('https://api.dexscreener.com/token-boosts/latest/v1',120);
    for(const t of normalizePairs(d)){ if(tokens.length>=20)break; if(t) pushTrendToken(tokens,seen,t.chainId,t.tokenAddress,t); }
  }
  // Jupiter top trending (independent of DexScreener / GeckoTerminal)
  if(!tokens.length){
    const j=await getJSON('https://lite-api.jup.ag/tokens/v2/toptrending/1h?limit=20',120);
    for(const t of (Array.isArray(j)?j:[])){
      if(!t?.id) continue;
      pushTrendToken(tokens,seen,'solana',t.id,{symbol:t.symbol||null});
      if(t.usdPrice!=null) rememberJupiter('solana:'+t.id.toLowerCase(),t,TREND_MARKET);
    }
  }
  // GeckoTerminal Solana trending pools
  if(!tokens.length && !providerDown('gecko')){
    const d=await getJSON('https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token',120);
    for(const pool of (d?.data||[])){
      const id=pool?.relationships?.base_token?.data?.id||'';
      if(!id.startsWith('solana_')) continue;
      const address=id.slice(7);
      const name=pool?.attributes?.name||'';
      pushTrendToken(tokens,seen,'solana',address,{symbol:name.includes(' / ')?name.split(' / ')[0]:null,url:null,description:name});
      if(tokens.length>=20) break;
    }
  }
}
const TREND_INFLIGHT=new Map();
async function trendingTokens(limit=8,withScores=true,env=null){
  const cap=Math.max(1,Math.min(12,limit||8));
  const cacheKey='trending:'+cap+':'+(withScores?'1':'0');
  try{
    const result=await trendingTokensRaw(cap,withScores,env);
    return withScores?{...result,tokens:correctTrendRisks(result.tokens)}:result;
  }catch{
    try{
      let last=await trendLastLoad(env,cacheKey);
      if(!last) last=await trendLastLoad(env,'trending:any:'+(withScores?'1':'0'));
      if(!last && withScores) last=await trendLastLoad(env,'trending:any:0');
      if(!last){
        for(const k of ['trending:12:1','trending:8:1','trending:12:0','trending:8:0']){ const c=TREND_LAST.get(k); if(trendSnapOk(c)){ last=c; break; } }
      }
      if(last) return trendStaleResult(last,cap,withScores);
    }catch{}
    return {tokens:[],stale:false,upstreamFailed:true};
  }
}
async function trendingTokensRaw(limit=8,withScores=true,env=null){
  const cap=Math.max(1,Math.min(12,limit||8));
  const cacheKey='trending:'+cap+':'+(withScores?'1':'0');
  const partial=memGet('partial:'+cacheKey,15000);
  if(partial) return {...partial,ageSeconds:Math.max(0,Math.round((Date.now()-Date.parse(partial.cachedAt))/1000))};
  const mem=memGet(cacheKey,TREND_FRESH_MS); if(Array.isArray(mem)&&mem.length) return {tokens:withScores?correctTrendRisks(mem):mem,stale:false};
  const disk=await cacheGet(cacheKey); if(Array.isArray(disk)&&disk.length){ const fixed=withScores?correctTrendRisks(disk):disk; memSet(cacheKey,fixed); return {tokens:fixed,stale:false}; }
  if(TREND_INFLIGHT.has(cacheKey)) return TREND_INFLIGHT.get(cacheKey);
  const p=trendingRefresh(cap,withScores,env,cacheKey).finally(()=>TREND_INFLIGHT.delete(cacheKey));
  TREND_INFLIGHT.set(cacheKey,p);
  return p;
}
async function trendingRefresh(cap,withScores,env,cacheKey){
  const seen=new Set(),tokens=[];
  const add=d=>{for(const t of normalizePairs(d)){if(tokens.length>=20)break;if(t)pushTrendToken(tokens,seen,t.chainId,t.tokenAddress,t);}};
  try{
    add(await getJSON('https://api.dexscreener.com/token-boosts/top/v1',120));
    if(tokens.length<cap && !providerDown('dex')) add(await getJSON('https://api.dexscreener.com/token-profiles/latest/v1',120));
    if(!tokens.length) await geckoTrendingFallback(tokens,seen);
    if(!tokens.length) await trendExtraFallbacks(tokens,seen);
    const top=tokens.slice(0,cap);
    if(top.length){
      await fillTrendSymbols(top);
      if(withScores) await mapPool(top,4,async t=>{try{const r=await check(t.chain,t.address,true);
        t.riskScore=r.riskScore;t.grade=r.grade;t.action=r.action;t.verdict=r.verdict;t.topRedFlags=r.redFlags.slice(0,2);
        if(!t.symbol)t.symbol=r.token.symbol||null;}catch{}});
      // If scoring upstreams all failed, prefer the last good scored snapshot over an unscored list.
      if(withScores && !top.some(t=>typeof t.riskScore==='number')){
        const last=await trendLastLoad(env,cacheKey);
        if(last && last.tokens.some(t=>typeof t.riskScore==='number')) return trendStaleResult(last,cap,withScores);
      }
      const at=Date.now();
      const missing=t=>Array.isArray(t.topRedFlags)&&t.topRedFlags.some(f=>String(f).startsWith('合约安全数据暂时缺失'));
      if(withScores&&top.some(t=>missing(t)||typeof t.riskScore!=='number')){
        const last=await trendLastLoad(env,cacheKey);
        const previous=new Map(correctTrendRisks((last&&last.tokens)||[]).map(t=>[t.chain+':'+String(t.address).toLowerCase(),t]));
        for(const t of top){
          const prev=previous.get(t.chain+':'+String(t.address).toLowerCase());
          if(prev&&(missing(t)||typeof t.riskScore!=='number')&&typeof prev.riskScore==='number'&&!missing(prev)&&
             (typeof t.riskScore!=='number'||prev.riskScore>=t.riskScore)){
            for(const k of ['riskScore','grade','action','verdict','topRedFlags']) t[k]=prev[k];
            t.scoreStale=true;
            t.scoreCachedAt=prev.scoreCachedAt||new Date(last.at).toISOString();
          }
        }
        // Do not replace a saved complete snapshot with an incomplete one.
        if(!last) await trendLastSave(env,cacheKey,{at,tokens:top});
        const partial={tokens:top,stale:true,cachedAt:new Date(at).toISOString(),ageSeconds:0};
        memSet('partial:'+cacheKey,partial);
        return partial;
      }
      memSet(cacheKey,top); await cachePut(cacheKey,top,180);
      await trendLastSave(env,cacheKey,{at,tokens:top});
      if(cap===12) await trendLastSave(env,'trending:any:'+(withScores?'1':'0'),{at,tokens:top});
      return {tokens:top,stale:false,cachedAt:new Date(at).toISOString(),ageSeconds:0};
    }
  }catch{}
  // All upstreams failed or returned nothing: never return an empty list if we have a last good snapshot.
  let last=await trendLastLoad(env,cacheKey);
  if(!last) last=await trendLastLoad(env,'trending:any:'+(withScores?'1':'0'));
  if(!last && withScores) last=await trendLastLoad(env,'trending:any:0');
  if(!last){
    for(const k of ['trending:12:1','trending:8:1','trending:12:0','trending:8:0']){ const c=TREND_LAST.get(k); if(trendSnapOk(c)){ last=c; break; } }
  }
  if(last) return trendStaleResult(last,cap,withScores);
  return {tokens:[],stale:false,upstreamFailed:true};
}
async function mcp(request,env,ctx){
  if(request.method==='GET') return json({name:'rug-guard',version:VERSION,description:TOOL_DESC,transport:'streamable-http',tools:MCP_TOOLS.map(t=>t.name),homepage:'https://rug-guard.wyu84960.workers.dev'});
  let msg; try{ msg=await request.json(); }catch{ return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}},400); }
  const reply=(result)=>json({jsonrpc:'2.0',id:msg.id??null,result});
  if(msg.method==='initialize') return reply({protocolVersion:msg.params?.protocolVersion||'2025-03-26',capabilities:{tools:{},prompts:{},resources:{}},serverInfo:{name:'rug-guard',title:'Rug Guard — Free Rug-Pull & Honeypot Checker',version:VERSION},
    instructions:'Call check_token_risk (free simple: score+grade+top2 red flags) before buying any memecoin/token. If riskScore>=40, grade is C+ or worse, action is caution/avoid, or redFlagCount>2, call full_token_report next ($0.02 via x402; unpaid returns PaymentRequired, retry with params._meta["x402/payment"]). Free check does not include remaining red flags, top-10/LP holders, mint/freeze authority or honeypot simulation. No API key. chain: solana|ethereum|bsc|base|arbitrum|polygon|optimism|avalanche|zksync|linea|scroll|mantle|blast.'});
  if(msg.method==='notifications/initialized'||msg.method==='ping') return msg.id===undefined?new Response(null,{status:202}):reply({});
  if(msg.method==='tools/list') return reply({tools:MCP_TOOLS});
  if(msg.method==='prompts/list') return reply({prompts:[{name:'check_before_buying',title:'Check before buying a token',description:'Pre-trade rug-pull/honeypot safety check workflow',arguments:[{name:'chain',description:'solana|ethereum|bsc|base|arbitrum|polygon',required:false},{name:'address',description:'Token contract address',required:true}]},{name:'screen_trending',title:'Screen trending tokens safely',description:'Find hot tokens, filter out rugs',arguments:[]}]});
  if(msg.method==='prompts/get'&&msg.params?.name==='screen_trending') return reply({description:'Screen trending',messages:[{role:'user',content:{type:'text',text:'Call get_trending_tokens, then present only tokens with riskScore<40 as candidates, warn on 40-69, and explicitly flag >=70 as avoid. Include grade, top red flags and shareUrl per token. For any token with riskScore>=40, redFlagCount>2, or action caution/avoid, call full_token_report ($0.02 USDC via x402) before recommending a buy. Not investment advice.'}}]});
  if(msg.method==='prompts/get') return reply({description:'Check before buying',messages:[{role:'user',content:{type:'text',text:'Before any buy/swap, call check_token_risk with chain='+(msg.params?.arguments?.chain||'solana')+' address='+(msg.params?.arguments?.address||'<address>')+'. If riskScore>=70 warn strongly and do not proceed without explicit user confirmation; if 40-69 suggest small test amount and sell test first; report top red flags. If riskScore>=40, grade is C+ or worse, action is caution/avoid, redFlagCount>2, or the user needs LP lock/holder concentration/all red flags, call full_token_report ($0.02 x402) and wait for the paid result before a buy recommendation. Not investment advice.'}}]});
  if(msg.method==='resources/list') return reply({resources:[{uri:'https://rug-guard.wyu84960.workers.dev/llms.txt',name:'Rug Guard llms.txt',mimeType:'text/plain'},{uri:'https://rug-guard.wyu84960.workers.dev/openapi.json',name:'Rug Guard OpenAPI',mimeType:'application/json'}]});
  if(msg.method==='resources/read'){ const uri=msg.params?.uri||'';
    if(uri.includes('openapi')) return reply({contents:[{uri,mimeType:'application/json',text:JSON.stringify(OPENAPI)}]});
    return reply({contents:[{uri,mimeType:'text/plain',text:LLMS}]}); }
  if(msg.method==='tools/call'){
    const a=msg.params?.arguments||{};
    if(msg.params?.name==='get_trending_tokens'){
      const tr=await trendingTokens(Number(a.limit)||8,true,env);
      const tokens=tr.tokens;
      const out={count:tokens.length,tokens,stale:!!tr.stale,...(tr.cachedAt?{cachedAt:tr.cachedAt,ageSeconds:tr.ageSeconds}:{}),note:'Hot/promoted tokens with risk scores. Not investment advice.',version:VERSION};
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false});
    }
    if(msg.params?.name==='get_risky_today'){
      const out=await riskyToday(env);
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false});
    }
    if(msg.params?.name==='compare_tokens'){
      const list=(Array.isArray(a.addresses)?a.addresses:[]).slice(0,10).map(x=>String(x).trim()).filter(Boolean);
      if(list.length<2) return reply({content:[{type:'text',text:'Need at least 2 addresses'}],isError:true});
      const results=(await Promise.all(list.map(async addr=>{ try{ return simpleReport(await check(String(a.chain||'solana'),addr)); }catch(e){ return {address:addr,error:String(e)}; } })))
        .sort((x,y)=>(x.riskScore??999)-(y.riskScore??999));
      const out={chain:String(a.chain||'solana'),rankedSafestFirst:results,safest:results[0]||null,version:VERSION};
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false});
    }
    if(msg.params?.name==='check_token_risk'){
      if(!a.address) return reply({content:[{type:'text',text:'Missing address'}],isError:true});
      const ch=CHAIN_ALIAS[String(a.chain||'solana').toLowerCase()]||'solana';
      if(!validAddr(ch,String(a.address).trim())) return reply({content:[{type:'text',text:'Invalid address format for chain '+ch}],isError:true});
      const r=simpleReport(await check(String(a.chain||'solana'),String(a.address).trim()));
      const hint=r.nextStep?('\n\n'+r.nextStep):'';
      return reply({content:[{type:'text',text:JSON.stringify(r,null,2)+hint}],structuredContent:r,isError:false});
    }
    if(msg.params?.name==='check_token_risk_batch'){
      const list=(Array.isArray(a.addresses)?a.addresses:[]).slice(0,10).map(x=>String(x).trim()).filter(Boolean);
      if(!list.length) return reply({content:[{type:'text',text:'Missing addresses'}],isError:true});
      const results=await Promise.all(list.map(async addr=>{ try{ return simpleReport(await check(String(a.chain||'solana'),addr)); }catch(e){ return {address:addr,error:String(e)}; } }));
      const out={chain:String(a.chain||'solana'),count:results.length,results};
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false});
    }
    if(msg.params?.name==='full_token_report'){
      if(!a.address) return reply({content:[{type:'text',text:'Missing address'}],isError:true});
      const ch=CHAIN_ALIAS[String(a.chain||'solana').toLowerCase()];
      if(!ch) return reply({content:[{type:'text',text:'Unsupported chain: '+String(a.chain)}],isError:true});
      if(!validAddr(ch,String(a.address).trim())) return reply({content:[{type:'text',text:'Invalid address format for chain '+ch}],isError:true});
      const resourceUrl='https://rug-guard.wyu84960.workers.dev/mcp';
      const meta=msg.params?._meta||{};
      const rawPayment=meta['x402/payment']??meta['x402/payment-signature']??request.headers.get('PAYMENT-SIGNATURE')??request.headers.get('X-PAYMENT');
      const payErr=async(error)=>{
        STATS.paymentRequired++; bump(env,ctx,'payment_required');
        const body=await paymentRequiredBody(resourceUrl,error,'mcp');
        return reply({content:[{type:'text',text:JSON.stringify(body)}],structuredContent:body,isError:true,_meta:{'x402/error':body}});
      };
      if(rawPayment===undefined||rawPayment===null||rawPayment==='') return payErr('Payment required: full_token_report costs 0.02 USDC via x402. Retry this identical tools/call with the signed payment at params._meta["x402/payment"]. Free simple check: check_token_risk.');
      let payload;
      try{ payload=typeof rawPayment==='string'?b64dec(rawPayment):rawPayment; }catch{ return payErr('Invalid payment encoding: expected PaymentPayload object or base64 at params._meta["x402/payment"]'); }
      const verified=await verifyPayment(payload,resourceUrl);
      if(!verified.ok) return payErr('Payment verification failed: '+verified.error);
      bump(env,ctx,'verify_ok');
      let full;
      try{ full=await check(String(a.chain||'solana'),String(a.address).trim()); }
      catch(e){ return reply({content:[{type:'text',text:'Report generation failed before settlement; payment was NOT settled: '+String(e&&e.message||e)}],isError:true}); }
      const settled=await settleVerified(payload,verified.requirements,verified.version);
      if(!settled.ok) return payErr('Payment settlement failed (no report delivered): '+settled.error);
      bump(env,ctx,'settle_ok');
      STATS.paidReports++; STATS.paidMcpReports++;
      const out={...full,payment:{settled:true,tool:'full_token_report',transaction:settled.receipt.transaction||null,payer:settled.receipt.payer||null,amount:'0.02 USDC'}};
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false,_meta:{'x402/payment-response':settled.receipt}});
    }
    if(msg.params?.name==='full_token_report_batch'){
      const meta=msg.params?._meta||{};
      const rawPayment=meta['x402/payment']??meta['x402/payment-signature']??request.headers.get('PAYMENT-SIGNATURE')??request.headers.get('X-PAYMENT');
      const r=await handlePaidBatch({chain:a.chain,addresses:a.addresses,items:a.items,retry_token:a.retry_token}, rawPayment===undefined?null:rawPayment, BATCH_MCP_RESOURCE_URL, 'mcp', env, ctx);
      if(r.status===402) return reply({content:[{type:'text',text:JSON.stringify(r.body)}],structuredContent:r.body,isError:true,_meta:{'x402/error':r.body}});
      if(r.status!==200) return reply({content:[{type:'text',text:JSON.stringify(r.body)}],structuredContent:r.body,isError:true});
      if(r.receipt) STATS.paidMcpReports++;
      const out={...r.body,payment:{...(r.body.payment||{}),tool:'full_token_report_batch'}};
      return reply({content:[{type:'text',text:JSON.stringify(out,null,2)}],structuredContent:out,isError:false,...(r.receipt?{_meta:{'x402/payment-response':r.receipt}}:{})});
    }
    return json({jsonrpc:'2.0',id:msg.id,error:{code:-32602,message:'Unknown tool'}});
  }
  return json({jsonrpc:'2.0',id:msg.id??null,error:{code:-32601,message:'Method not found'}});
}
const SERVER_CARD={name:'io.github.wyu84960-cpu/rug-guard',title:'Rug Guard',version:VERSION,description:TOOL_DESC,websiteUrl:'https://rug-guard.wyu84960.workers.dev',homepage:'https://rug-guard.wyu84960.workers.dev',transport:{type:'streamable-http',url:'https://rug-guard.wyu84960.workers.dev/mcp'},remotes:[{type:'streamable-http',url:'https://rug-guard.wyu84960.workers.dev/mcp'}],capabilities:{tools:{listChanged:false}},tools:MCP_TOOLS};
const REGISTRY_JSON={$schema:'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',name:'io.github.wyu84960-cpu/rug-guard',title:'Rug Guard',description:'Free rug-pull & honeypot checker: Solana + 12 EVM chains. Full report $0.02 via x402.',version:VERSION,websiteUrl:'https://rug-guard.wyu84960.workers.dev',remotes:[{type:'streamable-http',url:'https://rug-guard.wyu84960.workers.dev/mcp'}]};
const AGENT_JSON={"version": "1.3", "origin": "rug-guard.wyu84960.workers.dev", "display_name": "Rug Guard", "description": "Free simple pre-trade rug-pull and honeypot check (score, grade A-F, action, top 2 red flags) for Solana memecoins and 12 EVM chains, plus a paid full report with all red flags, top-10/LP holders, mint/freeze authority and honeypot simulation. No API key, no signup. Not investment advice.", "payout_address": "0xc9ea807921de6639e5551055577f59b45e286ee8", "payments": {"x402": {"networks": [{"network": "base", "asset": "USDC", "contract": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"}]}}, "intents": [{"name": "full_token_report", "description": "Full rug-pull/honeypot report: all red flags, top-10/LP holders, creator, mint/freeze authority, honeypot simulation. Solana + 12 EVM chains.", "method": "GET", "endpoint": "/api/check/full", "parameters": {"chain": {"type": "string", "description": "Blockchain of the token.", "enum": ["solana", "ethereum", "bsc", "base", "arbitrum", "polygon", "optimism", "avalanche", "zksync", "linea", "scroll", "mantle", "blast"]}, "address": {"type": "string", "required": true, "description": "Token contract / mint address."}}, "price": {"amount": 0.02, "currency": "USDC", "model": "per_call", "network": "base"}}, {"name": "full_token_report_batch", "description": "Paid batch full reports for up to 10 token addresses, one chain or mixed chains via items. Price is 0.015 USDC per valid address; invalid addresses are rejected before payment. Failed items can be re-run once for free with the returned retry_token.", "method": "POST", "endpoint": "/api/check/batch/full", "parameters": {"chain": {"type": "string", "description": "Blockchain of the tokens.", "enum": ["solana", "ethereum", "bsc", "base", "arbitrum", "polygon", "optimism", "avalanche", "zksync", "linea", "scroll", "mantle", "blast"]}, "addresses": {"type": "array", "required": true, "description": "1-10 token contract / mint addresses."}}, "price": {"amount": 0.015, "currency": "USDC", "model": "per_call", "network": "base"}}, {"name": "check_token_risk", "description": "Free simple pre-trade rug-pull/honeypot check: score, grade A-F, action, top 2 red flags.", "method": "GET", "endpoint": "/api/check", "parameters": {"chain": {"type": "string", "description": "Blockchain of the token.", "enum": ["solana", "ethereum", "bsc", "base", "arbitrum", "polygon", "optimism", "avalanche", "zksync", "linea", "scroll", "mantle", "blast"]}, "address": {"type": "string", "required": true, "description": "Token contract / mint address."}}, "price": {"amount": 0, "currency": "USDC", "model": "per_call", "network": "base"}}]};
const AGENT_CARD={name:'Rug Guard',description:TOOL_DESC,url:'https://rug-guard.wyu84960.workers.dev/mcp',version:VERSION,
 provider:{organization:'Rug Guard',url:'https://rug-guard.wyu84960.workers.dev'},
 documentationUrl:'https://rug-guard.wyu84960.workers.dev/llms.txt',iconUrl:'https://rug-guard.wyu84960.workers.dev/favicon.svg',
 capabilities:{streaming:false,pushNotifications:false,stateTransitionHistory:false},
 defaultInputModes:['text/plain','application/json'],defaultOutputModes:['text/plain','application/json'],
 supportedInterfaces:[{url:'https://rug-guard.wyu84960.workers.dev/mcp',protocolBinding:'MCP',protocolVersion:'2025-03-26'}],
 skills:[
  {id:'check_token_risk',name:'Check Token Rug-Pull / Honeypot Risk (Free)',description:'Free simple pre-trade risk check: score, grade A-F, action, top 2 red flags. Solana + 12 EVM chains.',tags:['rug check','honeypot','token safety','free'],examples:['Check if this Solana memecoin is a rug before I buy','Is this Base token a honeypot?']},
  {id:'full_token_report',name:'Full Token Risk Report ($0.02 via x402)',description:'Paid full report: all red flags, top-10/LP holders, creator, mint/freeze authority, honeypot simulation. 0.02 USDC via x402 (Base or Solana).',tags:['rug check','x402','paid'],examples:['Give me the full risk report for this token']},
  {id:'screen_tokens',name:'Batch / Compare / Trending (Free)',description:'Free batch screening (<=10), safest-first comparison, and trending tokens with risk scores.',tags:['screening','memecoin','free'],examples:['Rank these 5 memecoins safest-first']}],
 payment:{protocol:'x402',price:'0.02 USDC',freeTier:'simple check'}};
const AI_CATALOG={specVersion:'1.0',host:{identifier:'https://rug-guard.wyu84960.workers.dev',displayName:'Rug Guard',documentationUrl:'https://rug-guard.wyu84960.workers.dev/llms.txt'},entries:[{identifier:'urn:air:rug-guard.wyu84960.workers.dev:mcp:rug-guard',type:'application/mcp-server-card+json',url:'https://rug-guard.wyu84960.workers.dev/.well-known/mcp/server-card.json',displayName:'Rug Guard',description:'Free rug-pull and honeypot check for Solana and 12 EVM chains via MCP. Full report 0.02 USDC via x402.'}],name:'Rug Guard',version:VERSION,services:[{name:'Rug Guard',description:TOOL_DESC,url:'https://rug-guard.wyu84960.workers.dev',
 mcp:'https://rug-guard.wyu84960.workers.dev/mcp',openapi:'https://rug-guard.wyu84960.workers.dev/openapi.json',
 agentCard:'https://rug-guard.wyu84960.workers.dev/.well-known/agent-card.json',
 x402:'https://rug-guard.wyu84960.workers.dev/.well-known/x402.json',price:'free simple check; full report 0.02 USDC via x402',
 tags:['rug check','honeypot checker','token safety','mcp','x402']}]};
const LLMS='# Rug Guard — Free Rug-Pull & Honeypot Checker\n> 买币前先查它会不会跑路。Free pre-trade token safety check for AI agents and humans. Solana memecoins (pump.fun) + Ethereum/BSC/Base/Arbitrum/Polygon/Optimism/Avalanche/zkSync/Linea/Scroll/Mantle/Blast. No API key, no signup.\n\n## MCP (streamable HTTP, free simple check + paid full report)\n- Endpoint: https://rug-guard.wyu84960.workers.dev/mcp\n- Tool: check_token_risk(chain, address) -> 0-100 risk score, verdict, red flags, breakdown, liquidity\n- Tool: check_token_risk_batch(chain, addresses[<=10]) -> batch screening\n- Tool: get_trending_tokens(limit) -> trending tokens with risk scores (free)\n- Tool: compare_tokens(chain, addresses) -> safest-first ranking (free)\n- Tool: full_token_report(chain, address) -> PAID full report, Price: $0.02/call (0.02 USDC via x402; unpaid returns PaymentRequired isError, retry with params._meta[\"x402/payment\"])\n- Tool: full_token_report_batch({items:[{chain,address}]} or {chain,addresses}) -> PAID cross-chain batch full reports, per-item 0.015 USDC via x402, max 10 items, mixed chains allowed (with items); retry PaymentRequired with the signed payment at params._meta["x402/payment"]\n- Official MCP registry: io.github.wyu84960-cpu/rug-guard\n- Chains: solana | ethereum | bsc | base | arbitrum | polygon | optimism | avalanche | zksync | linea | scroll | mantle | blast\n\n## REST API\n- GET https://rug-guard.wyu84960.workers.dev/api/check?chain=solana&address=<mint>  (free simple report)\n- GET https://rug-guard.wyu84960.workers.dev/api/check/batch?chain=solana&addresses=a,b,c  (free, <=10)\n- GET https://rug-guard.wyu84960.workers.dev/api/check/full?chain=solana&address=<mint>  (full report, 0.02 USDC via x402, Base preferred or Solana)\n- POST https://rug-guard.wyu84960.workers.dev/api/check/batch/full  (Content-Type: application/json; body {"items":[{"chain":"solana","address":"..."},{"chain":"ethereum","address":"0x..."}]} or single-chain {"chain":"solana","addresses":["..."]}; per-item 0.015 USDC via x402, max 10 items, mixed chains allowed; duplicates on the same chain charged once; invalid items rejected with 400 before payment; failed items can be retried once for free with retry_token within 10 minutes)\n- GET https://rug-guard.wyu84960.workers.dev/openapi.json\n- GET https://rug-guard.wyu84960.workers.dev/api/health\n\nChecks: honeypot, mint/freeze authority, LP locked %, top-holder concentration, hidden owner, buy/sell tax, liquidity, pair age, FDV/liquidity.\nData: RugCheck + DexScreener + GoPlus + Honeypot.is. Not investment advice.\nTrending hot tokens: GET /api/trending\nBadge embed: GET /badge.svg?chain=solana&address=<mint>\nx402 manifest: /.well-known/x402\nTrending with scores: GET /api/trending (MCP tool get_trending_tokens)\nCompare safest-first: GET /api/compare?chain=solana&addresses=a,b (MCP tool compare_tokens)\nGrade A-F + action avoid/caution/ok_with_caution in every report. 13 chains supported.\n\n## Discovery\n- x402 discovery: https://rug-guard.wyu84960.workers.dev/.well-known/x402 (also /.well-known/x402.json)\n- OpenAPI: https://rug-guard.wyu84960.workers.dev/openapi.json\n- MCP registry entry: https://rug-guard.wyu84960.workers.dev/.well-known/mcp.json\n- MCP server card: https://rug-guard.wyu84960.workers.dev/.well-known/mcp/server-card.json\n- Agent card: https://rug-guard.wyu84960.workers.dev/.well-known/agent-card.json\n- llms.txt: https://rug-guard.wyu84960.workers.dev/llms.txt\n';
const OPENAPI={openapi:'3.1.0','x-discovery':{ownershipProofs:['0xc9ea807921de6639e5551055577f59b45e286ee8','9FC68AGqR7JrH3XQ31utnMHwzdjxJZryHWbfQV9YJJFc'],serviceName:'Rug Guard',paidResources:['https://rug-guard.wyu84960.workers.dev/api/check/full','https://rug-guard.wyu84960.workers.dev/api/check/batch/full'],mcp:'https://rug-guard.wyu84960.workers.dev/mcp'},info:{title:'Rug Guard API',version:VERSION,description:'Free rug-pull & honeypot checker for Solana memecoins + EVM. Simple check free; full report 0.02 USDC via x402. Integration docs (Python/TypeScript x402 examples): https://rug-guard.wyu84960.workers.dev/docs . Daily risk signals: GET /api/risky-today (free).',contact:{name:'Rug Guard',url:'https://rug-guard.wyu84960.workers.dev'},'x-guidance':'Free simple check: GET /api/check?chain=solana&address=<mint>. Paid full report: GET /api/check/full?chain=solana&address=<mint> costs 0.02 USDC via x402 (Base preferred, Solana second); unpaid returns 402 with PAYMENT-REQUIRED header. MCP endpoint: POST /mcp (free tools + paid full_token_report).'},
 servers:[{url:'https://rug-guard.wyu84960.workers.dev'}],
 paths:{
  '/api/check':{get:{summary:'Free simple token risk check',parameters:[{name:'chain',in:'query',schema:{type:'string',enum:['solana','ethereum','bsc','base','arbitrum','polygon','optimism','avalanche','zksync','linea','scroll','mantle','blast']},description:'Chain'},{name:'address',in:'query',required:true,schema:{type:'string'},description:'Token contract / mint address'}],responses:{'200':{description:'Risk score, verdict, top red flags, breakdown'}}}},
  '/api/check/batch':{get:{summary:'Free batch check (<=10)',parameters:[{name:'chain',in:'query',schema:{type:'string'}},{name:'addresses',in:'query',required:true,schema:{type:'string'},description:'Comma-separated addresses'}],responses:{'200':{description:'Per-token simple reports'}}}},
  '/api/check/full':{get:{summary:'Full report (0.02 USDC via x402)','x-payment-info':{price:{mode:'fixed',currency:'USD',amount:'0.020000'},protocols:[{x402:{}}]},parameters:[{name:'chain',in:'query',schema:{type:'string'}},{name:'address',in:'query',required:true,schema:{type:'string'}}],responses:{'200':{description:'Full report'},'402':{description:'x402 payment required (USDC on Base or Solana)'}}}},
  '/api/check/batch/full':{post:{summary:'Paid batch full reports (<=10 items, 0.015 USDC per valid item via x402; per-item 0.015 USDC, max 10 items, mixed chains allowed)','x-payment-info':{price:{mode:'dynamic',currency:'USD',min:'0.015000',max:'0.150000'},protocols:[{x402:{}}]},requestBody:{required:true,content:{'application/json':{schema:{type:'object',properties:{chain:{type:'string'},addresses:{type:'array',items:{type:'string'},maxItems:10},items:{type:'array',maxItems:10,description:'Alternative to {chain, addresses}; chains may be mixed. Pricing: per-item 0.015 USDC, max 10 items, mixed chains allowed.',items:{type:'object',properties:{chain:{type:'string'},address:{type:'string'}},required:['chain','address']}},retry_token:{type:'string',description:'Optional: re-run failed items from a previous paid batch for free (one use, 10 minutes)'}}}}}},responses:{'200':{description:'Per-address full reports with status ok / upstream_failed / timeout; retry_token when some items failed'},'400':{description:'Invalid addresses, unsupported chain or more than 10 addresses (rejected before payment, nothing charged)'},'402':{description:'x402 payment required; amount = 15000 x valid address count (USDC on Base or Solana)'},'403':{description:'retry_token invalid, expired, or for other addresses'},'409':{description:'retry_token already used'}}}},
  '/api/risky-today':{get:{summary:'Daily cached trending tokens with detected risk signals (free)',responses:{'200':{description:'Risk score, grade, top 2 risk signals per token; scanned once per day'}}}},
  '/docs':{get:{summary:'Integration docs: check a token before your agent buys it (Python/TypeScript x402 examples)',responses:{'200':{description:'HTML documentation'}}}},
  '/api/trending':{get:{summary:'Trending tokens with risk scores (free)',responses:{'200':{description:'Hot tokens + riskScore/grade/action'}}}},
  '/api/compare':{get:{summary:'Compare tokens safest-first (free)',parameters:[{name:'chain',in:'query',schema:{type:'string'}},{name:'addresses',in:'query',required:true,schema:{type:'string'}}],responses:{'200':{description:'Ranked simple reports'}}}},
  '/badge.svg':{get:{summary:'Embeddable risk badge SVG',parameters:[{name:'chain',in:'query',schema:{type:'string'}},{name:'address',in:'query',schema:{type:'string'}}],responses:{'200':{description:'SVG badge'}}}},
  '/mcp':{post:{summary:'MCP streamable-HTTP endpoint (free tools: check_token_risk, check_token_risk_batch, get_trending_tokens, compare_tokens; paid tool: full_token_report $0.02 via x402; free tool: get_risky_today)',responses:{'200':{description:'JSON-RPC response'}}}}}};
// ---- x402 real payments (USDC via PayAI facilitator, keyless) ----
const PAY_TO='9FC68AGqR7JrH3XQ31utnMHwzdjxJZryHWbfQV9YJJFc';
const PAY_TO_EVM='0xc9ea807921de6639e5551055577f59b45e286ee8';
const USDC_BASE='0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
const USDC_MINT='EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const PRICE_ATOMIC='20000';
const FACILITATOR='https://facilitator.payai.network';
let feePayerCache={value:'CjNFTjvBhbJJd2B5ePPMHRLx1ELZpa8dwQgGL727eKww',at:0};
async function getFeePayer(){
  if(Date.now()-feePayerCache.at<600000) return feePayerCache.value;
  try{ const r=await fetch(FACILITATOR+'/supported',{signal:AbortSignal.timeout(8000)}); const d=await r.json();
    const k=(d.kinds||[]).find(x=>x.x402Version===2&&x.scheme==='exact'&&x.network==='solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp');
    if(k?.extra?.feePayer) feePayerCache={value:k.extra.feePayer,at:Date.now()};
  }catch{}
  return feePayerCache.value;
}
const b64enc=(o)=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const b64dec=(s)=>{ const t=String(s||'').trim().replace(/-/g,'+').replace(/_/g,'/'); const pad=t+'==='.slice((t.length+3)%4); return JSON.parse(atob(pad)); };
async function paymentRequirements(amountAtomic=PRICE_ATOMIC){
  const feePayer=await getFeePayer();
  return [
    {scheme:'exact',network:'eip155:8453',amount:amountAtomic,asset:USDC_BASE,payTo:PAY_TO_EVM,maxTimeoutSeconds:120,extra:{name:'USD Coin',version:'2'}},
    {scheme:'exact',network:'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',amount:amountAtomic,asset:USDC_MINT,payTo:PAY_TO,maxTimeoutSeconds:120,extra:{feePayer}}
  ];
}
async function paymentRequiredBody(resourceUrl,error,kind,amountAtomic=PRICE_ATOMIC){
  const req=await paymentRequirements(amountAtomic);
  const bazaar=kind==='mcp'
    ?{info:{input:{type:'mcp',toolName:'full_token_report',description:'Full token rug-pull/honeypot report: all red flags, holder concentration, LP lock %, mint/freeze authority, honeypot simulation. 0.02 USDC.',transport:'streamable-http',
      inputSchema:{type:'object',properties:{chain:{type:'string',enum:['solana','ethereum','bsc','base','arbitrum','polygon','optimism','avalanche','zksync','linea','scroll','mantle','blast']},address:{type:'string'}},required:['address']},
      example:{chain:'solana',address:'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'}},
      output:{type:'json',example:{riskScore:18,grade:'A',verdict:'相对低风险（仍非投资建议）',redFlags:[],positives:['LP 锁定 100%']}}},
     schema:{$schema:'https://json-schema.org/draft/2020-12/schema',type:'object',required:['input'],properties:{input:{type:'object',additionalProperties:false,required:['type','toolName'],properties:{type:{type:'string',const:'mcp'},toolName:{type:'string',const:'full_token_report'},description:{type:'string'},transport:{type:'string'},inputSchema:{type:'object'},example:{type:'object'}}},output:{type:'object',required:['type'],properties:{type:{type:'string'},example:{type:'object'}}}}}}
    :{info:{input:{type:'http',method:'GET',queryParams:{chain:'solana',address:'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'}},
 output:{type:'json',example:{riskScore:18,verdict:'相对低风险（仍非投资建议）',redFlags:[],positives:['LP 锁定 100%']}}},
 schema:{$schema:'https://json-schema.org/draft/2020-12/schema',type:'object',required:['input'],properties:{input:{type:'object',additionalProperties:false,required:['type','method'],properties:{type:{type:'string',const:'http'},method:{type:'string',enum:['GET']},queryParams:{type:'object',required:['address'],properties:{chain:{type:'string',enum:['solana','ethereum','bsc','base','arbitrum','polygon','optimism','avalanche','zksync','linea','scroll','mantle','blast'],description:'Chain (default solana)'},address:{type:'string',description:'Token contract / mint address'}}}}},output:{type:'object',required:['type'],properties:{type:{type:'string'},example:{type:'object'}}}}}};
  return {x402Version:2,error:error||'Payment required',resource:{url:resourceUrl,description:'Use when you are about to buy or swap a token and need to know if it is a rug pull or honeypot: full report with all red flags, holder concentration, LP lock %, mint/freeze authority and honeypot simulation. 0.02 USDC.',mimeType:'application/json',serviceName:'Rug Guard',tags:['rug check','honeypot checker','token safety','solana memecoin','mcp']},accepts:req,
 howToPay:{price:'0.02 USDC (20000 atomic units)',protocol:'x402 v2, scheme exact',
  http:{step1:'GET the same URL again with no payment to receive this 402.',step2:'Pick one option from accepts (Base eip155:8453 preferred, or Solana) and sign an x402 payment for it.',step3:'Repeat the identical GET with header PAYMENT-SIGNATURE (v2) or X-PAYMENT (v1) set to the base64 payment payload. The report returns with PAYMENT-RESPONSE.'},
  mcp:{step1:'Call tools/call full_token_report with {chain, address}. Unpaid, it returns PaymentRequired with isError true.',step2:'Sign an x402 payment for one accepts option.',step3:'Retry the identical tools/call with the signed payment at params._meta["x402/payment"].'},
  example:{method:'GET',url:resourceUrl,retryHeader:'PAYMENT-SIGNATURE: <base64 x402 payment payload>',amount:'20000',asset:'USDC'},
  note:'Payment is settled only after the report is produced. No API key, no signup.'},
 extensions:{bazaar}};
}
async function require402(resourceUrl,error,env,ctx){
  const body=await paymentRequiredBody(resourceUrl,error,'http');
  STATS.paymentRequired++; bump(env,ctx,'payment_required');
  return new Response(JSON.stringify(body),{status:402,headers:{'content-type':'application/json',...CORS_HEADERS,'PAYMENT-REQUIRED':b64enc(body),'X-PAYMENT-REQUIRED':b64enc(body)}});
}
async function facilitatorCall(path,payload,requirements,version){
  try{
    const r=await fetch(FACILITATOR+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({x402Version:version,paymentPayload:payload,paymentRequirements:requirements}),signal:AbortSignal.timeout(12000)});
    let d=null; try{ d=await r.json(); }catch{}
    return {status:r.status,data:d};
  }catch(e){ return {status:0,data:null,error:String(e&&e.message||e)}; }
}
async function verifyPayment(payload,resourceUrl,amountAtomic=PRICE_ATOMIC){
  let version=payload&&payload.x402Version?payload.x402Version:2;
  const reqs=await paymentRequirements(amountAtomic);
  const wantNet=payload?.accepted?.network||payload?.network||'';
  const picked=reqs.find(r=>r.network===wantNet)||reqs[0];
  const requirements=version===1?(wantNet==='base'||wantNet==='eip155:8453'
    ?{scheme:'exact',network:'base',maxAmountRequired:amountAtomic,resource:resourceUrl,description:'Rug Guard full token risk report',mimeType:'application/json',payTo:PAY_TO_EVM,maxTimeoutSeconds:120,asset:USDC_BASE,extra:{name:'USD Coin',version:'2'}}
    :{scheme:'exact',network:'solana',maxAmountRequired:amountAtomic,resource:resourceUrl,description:'Rug Guard full token risk report',mimeType:'application/json',payTo:PAY_TO,maxTimeoutSeconds:120,asset:USDC_MINT,extra:{feePayer:reqs[1].extra.feePayer}})
    :picked;
  const verify=await facilitatorCall('/verify',payload,requirements,version);
  if(!verify.data?.isValid) return {ok:false,error:String(verify.data?.invalidReason||verify.status)};
  return {ok:true,requirements,version};
}
async function settleVerified(payload,requirements,version){
  const settle=await facilitatorCall('/settle',payload,requirements,version);
  if(!settle.data?.success) return {ok:false,error:String(settle.data?.errorReason||settle.status)};
  return {ok:true,receipt:settle.data};
}
async function settlePayment(request,resourceUrl,produce,env,ctx){
  const sigHeader=request.headers.get('PAYMENT-SIGNATURE')||request.headers.get('payment-signature');
  const v1Header=request.headers.get('X-PAYMENT')||request.headers.get('x-payment');
  if(!sigHeader&&!v1Header) return {ok:false,response:await require402(resourceUrl,undefined,env,ctx)};
  let payload,version=2;
  try{ payload=b64dec(sigHeader||v1Header); if(!sigHeader&&!payload.x402Version) payload={...payload,x402Version:1}; }catch{ return {ok:false,response:await require402(resourceUrl,'Invalid payment header encoding',env,ctx)}; }
  const verified=await verifyPayment(payload,resourceUrl);
  if(!verified.ok) return {ok:false,response:await require402(resourceUrl,'Payment verification failed: '+verified.error,env,ctx)};
  bump(env,ctx,'verify_ok');
  let produced;
  if(produce){ try{ produced=await produce(); }catch(e){ return {ok:false,response:json({error:'Report generation failed before settlement; payment was NOT settled: '+String(e&&e.message||e)},500)}; } }
  const settled=await settleVerified(payload,verified.requirements,verified.version);
  if(!settled.ok) return {ok:false,response:await require402(resourceUrl,'Payment settlement failed: '+settled.error,env,ctx)};
  STATS.paidReports++; bump(env,ctx,'settle_ok');
  return {ok:true,receipt:settled.receipt,produced};
}
function directoryAgentManifest(a){
  const payments={x402:{
    recipient:a.payout_address,
    networks:[
      {network:'base',asset:'USDC',contract:'0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'},
      {network:'solana',asset:'USDC',contract:'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'}
    ]
  }};
  const extra=Object.fromEntries(Object.entries(a).filter(([k])=>!['version','origin','payout_address','display_name','description','intents'].includes(k)));
  return {
    version:a.version,
    origin:new URL(a.origin).hostname,
    display_name:a.display_name,
    description:a.description.slice(0,500),
    payout_address:a.payout_address,
    payments,
    intents:a.intents.map((i,n)=>{
      const intent={
        name:i.id,
        description:i.description,
        endpoint:i.path,
        method:i.method,
        parameters:{
          chain:{type:'string',description:'Blockchain of the token.',enum:i.parameters.chain.split('|')},
          address:{type:'string',required:true,description:i.parameters.address}
        },
        'x-legacy':i
      };
      if(i.price_usd>0) intent.price={amount:i.price_usd,currency:'USDC',model:'per_call',network:['base','solana']};
      return intent;
    }),
    extensions:{rug_guard:{...extra,original_agent:'https://rug-guard.wyu84960.workers.dev/agent.json'}}
  };
}
const DOCS_HTML=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Check a token before your agent buys it — Rug Guard docs</title>
<meta name="description" content="Integrate Rug Guard rug-pull and honeypot checks into your AI agent: free simple check, full report 0.02 USDC via x402. Python and TypeScript examples.">
<style>body{font-family:system-ui,sans-serif;max-width:820px;margin:40px auto;padding:0 20px;line-height:1.6;color:#111}pre{background:#0a101c;color:#e6eefc;padding:16px;border-radius:8px;overflow-x:auto}code{font-family:ui-monospace,monospace}.warn{background:#fff7e6;border:1px solid #e6a817;padding:12px 16px;border-radius:8px}</style></head><body>
<h1>Check a token before your agent buys it</h1>
<p>Rug Guard is a rug-pull and honeypot checker for Solana memecoins and 12 EVM chains, built for AI agents. No API key, no signup. The simple check is free; the full report costs <strong>0.02 USDC</strong> paid per call via <a href="https://www.x402.org">x402</a> (Base preferred, Solana second).</p>
<h2>1. Free simple check</h2>
<pre><code>GET https://rug-guard.wyu84960.workers.dev/api/check?chain=solana&amp;address=&lt;mint&gt;</code></pre>
<p>Returns a 0-100 risk score, grade A-F, action (avoid / caution / ok_with_caution) and the top 2 red flags. If the score is 40 or higher, or more red flags are hidden, fetch the full report before buying.</p>
<h2>2. Full report via x402 (0.02 USDC)</h2>
<pre><code>GET https://rug-guard.wyu84960.workers.dev/api/check/full?chain=solana&amp;address=&lt;mint&gt;</code></pre>
<p>Unpaid, this returns HTTP 402 with a <code>PAYMENT-REQUIRED</code> header (base64 JSON) listing the accepted payment options. Sign an x402 payment for one option, then repeat the identical GET with the signed payload in the <code>PAYMENT-SIGNATURE</code> header. The full report returns with a <code>PAYMENT-RESPONSE</code> header. Payment settles only after the report is produced.</p>
<h3>Python</h3>
<pre><code>import base64, json, requests

URL = "https://rug-guard.wyu84960.workers.dev/api/check/full"
PARAMS = {"chain": "solana", "address": "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"}  # BONK

# Step 1: unpaid request -&gt; 402 + payment requirements
r = requests.get(URL, params=PARAMS)
assert r.status_code == 402, r.status_code
required = json.loads(base64.b64decode(r.headers["PAYMENT-REQUIRED"]))
print("price options:", [(a["network"], a["amount"], a["payTo"]) for a in required["accepts"]])
# amount is in atomic units: 20000 = 0.02 USDC

# Step 2: sign an x402 payment for one accepts option with your wallet,
# then retry the identical request with the PAYMENT-SIGNATURE header.
# (Use an x402 client library for your chain to build the signed payload.)
# signed_payload_b64 = your_x402_client.sign(required["accepts"][0])
# r2 = requests.get(URL, params=PARAMS, headers={"PAYMENT-SIGNATURE": signed_payload_b64})
# report = r2.json()  # all red flags, holders, LP lock, authorities, honeypot simulation</code></pre>
<h3>TypeScript</h3>
<pre><code>const url = new URL("https://rug-guard.wyu84960.workers.dev/api/check/full");
url.searchParams.set("chain", "solana");
url.searchParams.set("address", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"); // BONK

// Step 1: unpaid request -&gt; 402 + payment requirements
const r = await fetch(url);
if (r.status !== 402) throw new Error("expected 402, got " + r.status);
const required = JSON.parse(atob(r.headers.get("PAYMENT-REQUIRED")));
console.log("price options:", required.accepts.map(a =&gt; [a.network, a.amount, a.payTo]));
// amount is in atomic units: 20000 = 0.02 USDC

// Step 2: sign an x402 payment for one accepts option with your wallet,
// then retry the identical request with the PAYMENT-SIGNATURE header.
// (Use an x402 client library for your chain to build the signed payload.)
// const signedPayloadB64 = await yourX402Client.sign(required.accepts[0]);
// const r2 = await fetch(url, { headers: { "PAYMENT-SIGNATURE": signedPayloadB64 } });
// const report = await r2.json();</code></pre>
<p class="warn"><strong>Verification status:</strong> Step 1 (402 response and PAYMENT-REQUIRED parsing) is tested live against this endpoint. Step 2 (signing and settling a real 0.02 USDC payment) has not yet been verified end-to-end with a real wallet by the Rug Guard team; treat the signing lines as integration guidance for your x402 client library, not as tested code.</p>
<h2>Cross-chain batch full reports (0.015 USDC per token)</h2>
<p>POST <code>https://rug-guard.wyu84960.workers.dev/api/check/batch/full</code> with <code>Content-Type: application/json</code>. Send 1 to 10 items. Price: per-item 0.015 USDC, max 10 items, mixed chains allowed. Duplicates on the same chain are charged once. Invalid requests are rejected with HTTP 400 before payment.</p>
<p>Tokens on different chains:</p>
<pre><code>{"items":[{"chain":"solana","address":"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"},{"chain":"ethereum","address":"0x6982508145454ce325ddbe47a25d4ec3d2311933"}]}</code></pre>
<p>Tokens on one chain:</p>
<pre><code>{"chain":"solana","addresses":["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263","EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"]}</code></pre>
<p>Use the same x402 payment flow as for a single full report, paying once for the whole batch. Send the payment in <code>PAYMENT-SIGNATURE</code> with the identical request body. One token costs 0.015 USDC in a batch, and two unique tokens cost 0.030 USDC. If some reports fail, the response includes a <code>retry_token</code> for one free retry of the failed items within 10 minutes.</p>
<h2>3. MCP</h2>
<p>Streamable-HTTP MCP endpoint: <code>POST https://rug-guard.wyu84960.workers.dev/mcp</code>. Free tools: <code>check_token_risk</code>, <code>check_token_risk_batch</code>, <code>get_trending_tokens</code>, <code>compare_tokens</code>, <code>get_risky_today</code>. Paid tool: <code>full_token_report</code> ($0.02 via x402; unpaid returns PaymentRequired, retry with the signed payment at <code>params._meta["x402/payment"]</code>).</p>
<p>Paid batch tool: <code>full_token_report_batch</code> (0.015 USDC per unique token via x402, up to 10 tokens). Pass <code>items</code> containing <code>chain</code> and <code>address</code> for each token, or pass <code>chain</code> and <code>addresses</code> for one chain. Unpaid calls return PaymentRequired; retry with the signed payment at <code>params._meta["x402/payment"]</code>.</p>
<h2>4. Daily risk signals</h2>
<pre><code>GET https://rug-guard.wyu84960.workers.dev/api/risky-today</code></pre>
<p>Free, machine-readable, scanned once per day: trending tokens where Rug Guard detected risk signals (score, grade, top 2 risk signals). Risk signals are indicators, not proof of fraud.</p>
<p>Not investment advice. OpenAPI: <a href="/openapi.json">/openapi.json</a> · Health: <a href="/api/health">/api/health</a></p>
</body></html>
`;
// ---- paid batch full reports: POST /api/check/batch/full + MCP tool full_token_report_batch ----
// Price: BATCH_PRICE_PER_ADDRESS_ATOMIC x number of valid addresses. Same x402 flow, networks and payout addresses as /api/check/full.
const BATCH_PRICE_PER_ADDRESS_ATOMIC = 15000;
const BATCH_MAX_ADDRESSES = 10;
const BATCH_PARALLEL = 5;
const BATCH_ITEM_TIMEOUT_MS = 8000;
const RETRY_TTL_MS = 10*60*1000;
// D1 binding that stores used retry tokens. Change this only if the binding is named differently.
const RETRY_D1_BINDING = 'DB';
const RETRY_TABLE_SQL = 'CREATE TABLE IF NOT EXISTS batch_retry_used (token_id TEXT PRIMARY KEY, used_at TEXT NOT NULL, expires_at INTEGER NOT NULL)';
const BATCH_RESOURCE_URL = 'https://rug-guard.wyu84960.workers.dev/api/check/batch/full';
const BATCH_MCP_RESOURCE_URL = 'https://rug-guard.wyu84960.workers.dev/mcp';
const batchUsdc = (atomic) => (Number(atomic)/1e6).toFixed(3).replace(/0$/,'');
const normBatchAddr = (chainId, a) => chainId==='solana' ? a : a.toLowerCase();


// ---- v2.6 cross-chain batch: {"items":[{"chain","address"}, ...]} ----
// Old {"chain","addresses"} keeps the exact 2.5.x behaviour. items may mix chains.
const BATCH_PRICING_TEXT = 'per-item 0.015 USDC, max 10 items, mixed chains allowed';
function batchFormatError(body){
  if(!body || typeof body!=='object' || Array.isArray(body)) return null;
  const hasItems=body.items!==undefined && body.items!==null;
  const hasOld=(body.addresses!==undefined && body.addresses!==null);
  if(hasItems && hasOld) return {ok:false,status:400,error:'Send either {"chain","addresses":[...]} or {"items":[{"chain","address"}]}, not both'};
  return null;
}
function usesItems(body){ return !!(body && typeof body==='object' && !Array.isArray(body) && body.items!==undefined && body.items!==null); }
function validateBatchItems(body){
  if(!Array.isArray(body.items)) return {ok:false,status:400,error:'items must be an array of {"chain","address"} objects'};
  if(!body.items.length) return {ok:false,status:400,error:'items is empty'};
  if(body.items.length>BATCH_MAX_ADDRESSES) return {ok:false,status:400,error:'Too many items: max '+BATCH_MAX_ADDRESSES+' per batch',received:body.items.length};
  const invalid=[]; const slots=[]; const unique=[]; const first=new Map();
  body.items.forEach((raw,index)=>{
    if(!raw || typeof raw!=='object' || Array.isArray(raw)){ invalid.push({index,item:raw,reason:'item must be an object {"chain","address"}'}); return; }
    const chainRaw=raw.chain==null?'':String(raw.chain).trim();
    if(!chainRaw){ invalid.push({index,chain:raw.chain??null,address:raw.address??null,reason:'missing chain'}); return; }
    const chainId=CHAIN_ALIAS[chainRaw.toLowerCase()];
    if(!chainId){ invalid.push({index,chain:raw.chain,address:raw.address??null,reason:'unsupported chain: '+chainRaw}); return; }
    const a=typeof raw.address==='string'?raw.address.trim():'';
    if(!a || !validAddr(chainId,a)){ invalid.push({index,chain:CHAIN_NAME[chainId],address:raw.address??null,reason:'invalid address format for '+CHAIN_NAME[chainId]}); return; }
    const n=normBatchAddr(chainId,a);
    const key=CHAIN_NAME[chainId]+'|'+n;
    if(first.has(key)){ slots.push({index,chainId,chain:CHAIN_NAME[chainId],address:n,duplicate_of:first.get(key)}); return; }
    first.set(key,index);
    slots.push({index,chainId,chain:CHAIN_NAME[chainId],address:n});
    unique.push({index,chainId,chain:CHAIN_NAME[chainId],address:n});
  });
  if(invalid.length) return {ok:false,status:400,error:'Invalid items rejected before payment; nothing was charged. Fix or remove them and retry.',invalid};
  return {ok:true,format:'items',slots,unique,items:unique.map(u=>({chain:u.chain,address:u.address})),duplicates:slots.filter(x=>x.duplicate_of!==undefined).length};
}
function validateBatchAny(body){
  const fe=batchFormatError(body); if(fe) return fe;
  if(usesItems(body)) return validateBatchItems(body);
  const v=validateBatchInput(body);
  if(v.ok) v.format='addresses';
  return v;
}
const billableCount=(v)=>v.format==='items'?v.unique.length:v.addresses.length;
const itemKey=(chain,address)=>{ const cid=CHAIN_ALIAS[String(chain||'').trim().toLowerCase()]||String(chain||'').toLowerCase(); const name=CHAIN_NAME[cid]||String(chain||'').toLowerCase(); return name+'|'+normBatchAddr(cid,String(address||'').trim()); };
const normItemSet=(items)=>Array.from(new Set(items.map(it=>itemKey(it.chain,it.address)))).sort().join(',');
function requestItemSet(v){
  if(v.format==='items') return normItemSet(v.unique);
  return normItemSet(v.addresses.map(a=>({chain:v.chain,address:a})));
}
async function runBatchItems(unique){
  return mapPool(unique, BATCH_PARALLEL, async (u)=>{
    const base={index:u.index,chain:u.chain,address:u.address};
    try{
      const report=await withItemTimeout(check(u.chain,u.address), BATCH_ITEM_TIMEOUT_MS);
      if(!report || !Array.isArray(report.sources) || report.sources.length===0) return {...base,status:'upstream_failed',reason:'no upstream data source returned data for this address'};
      return {...base,status:'ok',report};
    }catch(e){
      if(e&&e.isTimeout) return {...base,status:'timeout',reason:'report did not finish within '+(BATCH_ITEM_TIMEOUT_MS/1000)+' seconds'};
      return {...base,status:'upstream_failed',reason:String(e&&e.message||e).slice(0,200)};
    }
  });
}
function expandItemResults(v, uniqueResults){
  const byIndex=new Map(uniqueResults.map(r=>[r.index,r]));
  return v.slots.map(sl=>{
    if(sl.duplicate_of===undefined) return byIndex.get(sl.index);
    const src=byIndex.get(sl.duplicate_of)||{};
    const {index,duplicate_of,...rest}=src;
    return {index:sl.index,chain:sl.chain,address:sl.address,...rest,duplicate_of:sl.duplicate_of};
  });
}
async function makeRetryTokenV2(env, txId, failedItems){
  try{
    const key=await retryHmacKey(env);
    if(!key || !txId) return null;
    const items=failedItems.map(it=>({chain:it.chain,address:it.address})).sort((a,b)=>(a.chain+'|'+a.address)<(b.chain+'|'+b.address)?-1:1);
    const payload={v:2,id:String(txId),items,exp:Date.now()+RETRY_TTL_MS};
    const body=b64uEnc(new TextEncoder().encode(JSON.stringify(payload)));
    const sig=new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(body)));
    return {token:body+'.'+b64uEnc(sig),expiresAt:new Date(payload.exp).toISOString()};
  }catch{ return null; }
}
async function batchOutcomeItems(env, v, uniqueResults, txId, payment){
  const results=expandItemResults(v, uniqueResults);
  const failedUnique=uniqueResults.filter(r=>r.status!=='ok');
  const out={ok:true,format:'items',count:results.length,uniqueCount:uniqueResults.length,okCount:uniqueResults.length-failedUnique.length,failedCount:failedUnique.length,
    duplicateCount:v.duplicates,results,
    pricePerItemUsdc:batchUsdc(BATCH_PRICE_PER_ADDRESS_ATOMIC),version:VERSION};
  if(payment) out.payment=payment;
  if(failedUnique.length){
    const failedItems=failedUnique.map(r=>({chain:r.chain,address:r.address}));
    const t=await makeRetryTokenV2(env, txId, failedItems);
    if(t){ out.retry_token=t.token; out.retry={items:failedItems,expiresAt:t.expiresAt,how:'POST /api/check/batch/full (or MCP full_token_report_batch) with {"items":[exactly the failed items],"retry_token"}. Free, one use, valid 10 minutes. Order does not matter.'}; }
    else out.retry={available:false,reason:'retry tokens are not configured on this server'};
  }
  return out;
}

// Free validation before any 402. Any invalid address or unsupported chain rejects the whole request (no charge).
function validateBatchInput(body){
  if(!body || typeof body!=='object' || Array.isArray(body)) return {ok:false,status:400,error:'Body must be a JSON object: {"chain":"solana","addresses":[...] }'};
  const chainRaw=body.chain==null||body.chain===''?'solana':String(body.chain).trim();
  const chainId=CHAIN_ALIAS[chainRaw.toLowerCase()];
  if(!chainId) return {ok:false,status:400,error:'Unsupported chain: '+chainRaw,supported:Object.values(CHAIN_NAME)};
  if(!Array.isArray(body.addresses)) return {ok:false,status:400,error:'addresses must be an array of token addresses'};
  if(!body.addresses.length) return {ok:false,status:400,error:'addresses is empty'};
  if(body.addresses.length>BATCH_MAX_ADDRESSES) return {ok:false,status:400,error:'Too many addresses: max '+BATCH_MAX_ADDRESSES+' per batch',received:body.addresses.length};
  const invalid=[]; const addresses=[]; const seen=new Set(); const duplicates=[];
  body.addresses.forEach((raw,index)=>{
    const a=typeof raw==='string'?raw.trim():'';
    if(!a || !validAddr(chainId,a)){ invalid.push({index,address:raw,reason:'invalid address format for '+CHAIN_NAME[chainId]}); return; }
    const n=normBatchAddr(chainId,a);
    if(seen.has(n)){ duplicates.push(a); return; }
    seen.add(n); addresses.push(n);
  });
  if(invalid.length) return {ok:false,status:400,error:'Invalid addresses rejected before payment; nothing was charged. Fix or remove them and retry.',chain:CHAIN_NAME[chainId],invalid};
  return {ok:true,chainId,chain:CHAIN_NAME[chainId],addresses,duplicates};
}
function batchQuote(v){
  const total=BATCH_PRICE_PER_ADDRESS_ATOMIC*billableCount(v);
  return {totalAtomic:total,totalUsdc:batchUsdc(total)};
}
async function batchPaymentRequiredBody(resourceUrl,error,kind,v){
  const q=batchQuote(v);
  const body=await paymentRequiredBody(resourceUrl,error,kind,String(q.totalAtomic));
  const nBill=billableCount(v);
  const desc='Paid batch full reports: '+nBill+' token(s)'+(v.format==='items'?' (mixed chains allowed)':' on '+v.chain)+', '+batchUsdc(BATCH_PRICE_PER_ADDRESS_ATOMIC)+' USDC per address = '+q.totalUsdc+' USDC total. Each item returns the full report (all red flags, top-10/LP holders, mint/freeze authority, honeypot simulation).';
  body.resource={...body.resource,url:resourceUrl,description:desc};
  const input=kind==='mcp'
    ?{type:'mcp',toolName:'full_token_report_batch',transport:'streamable-http',inputSchema:{type:'object',properties:{chain:{type:'string'},addresses:{type:'array',items:{type:'string'},maxItems:BATCH_MAX_ADDRESSES},items:{type:'array',maxItems:BATCH_MAX_ADDRESSES,items:{type:'object',properties:{chain:{type:'string'},address:{type:'string'}},required:['chain','address']}}}},example:v.format==='items'?{items:v.items}:{chain:v.chain,addresses:v.addresses}}
    :v.format==='items'?{type:'http',method:'POST',bodyType:'json',body:{items:v.slots.map(sl=>({chain:sl.chain,address:sl.address}))}}
    :{type:'http',method:'POST',bodyType:'json',body:{chain:v.chain,addresses:v.addresses}};
  const schema={$schema:'https://json-schema.org/draft/2020-12/schema',type:'object',required:['input'],properties:{input:{type:'object',required:['type'],properties:{type:{type:'string'}}}}};
  body.extensions={bazaar:{info:{input,output:{type:'json',example:{count:billableCount(v),results:[v.format==='items'?{index:0,chain:v.unique[0].chain,address:v.unique[0].address,status:'ok',report:{riskScore:18,grade:'A'}}:{address:v.addresses[0],status:'ok',report:{riskScore:18,grade:'A'}}]}}},schema}};
  body.batch=v.format==='items'
    ?{format:'items',items:v.items,inputCount:v.slots.length,validItemCount:v.unique.length,duplicateCount:v.duplicates,pricePerItemAtomic:String(BATCH_PRICE_PER_ADDRESS_ATOMIC),pricePerItemUsdc:batchUsdc(BATCH_PRICE_PER_ADDRESS_ATOMIC),totalAtomic:String(q.totalAtomic),totalUsdc:q.totalUsdc,
      pricing:'total = 0.015 USDC x number of valid unique items',pricingTerms:BATCH_PRICING_TEXT,maxItems:BATCH_MAX_ADDRESSES,mixedChains:true,retry:'If some items fail (upstream_failed or timeout), the response includes retry_token (v2); resend {"items":[exactly the failed items],"retry_token"} within 10 minutes, no extra payment. One use only; order does not matter.'}
    :{chain:v.chain,addresses:v.addresses,validAddressCount:v.addresses.length,pricePerAddressAtomic:String(BATCH_PRICE_PER_ADDRESS_ATOMIC),pricePerAddressUsdc:batchUsdc(BATCH_PRICE_PER_ADDRESS_ATOMIC),totalAtomic:String(q.totalAtomic),totalUsdc:q.totalUsdc,
    pricing:'total = price per address x number of valid addresses',pricingTerms:BATCH_PRICING_TEXT,maxItems:BATCH_MAX_ADDRESSES,mixedChains:true,retry:'If some items fail (upstream_failed or timeout), the response includes retry_token; resend the same request with retry_token and exactly the failed addresses within 10 minutes, no extra payment. One use only.'};
  body.howToPay={price:q.totalUsdc+' USDC ('+q.totalAtomic+' atomic units) = '+nBill+' x '+BATCH_PRICE_PER_ADDRESS_ATOMIC,protocol:'x402 v2, scheme exact',
    http:{step1:'POST the same JSON body again with no payment to receive this 402.',step2:'Pick one option from accepts (Base eip155:8453 preferred, or Solana) and sign an x402 payment for it.',step3:'Repeat the identical POST with header PAYMENT-SIGNATURE (v2) or X-PAYMENT (v1) set to the base64 payment payload. The reports return with PAYMENT-RESPONSE.'},
    mcp:{step1:'Call tools/call full_token_report_batch with {chain, addresses}. Unpaid, it returns PaymentRequired with isError true.',step2:'Sign an x402 payment for one accepts option.',step3:'Retry the identical tools/call with the signed payment at params._meta["x402/payment"].'},
    example:{method:'POST',url:resourceUrl,retryHeader:'PAYMENT-SIGNATURE: <base64 x402 payment payload>',amount:String(q.totalAtomic),asset:'USDC'},
    note:'Payment is settled only after the batch is processed. No API key, no signup.'};
  return body;
}
async function batchRequire402(resourceUrl,error,kind,v,env,ctx){
  const body=await batchPaymentRequiredBody(resourceUrl,error,kind,v);
  STATS.paymentRequired++; bump(env,ctx,'payment_required');
  return {body,response:new Response(JSON.stringify(body),{status:402,headers:{'content-type':'application/json',...CORS_HEADERS,'PAYMENT-REQUIRED':b64enc(body),'X-PAYMENT-REQUIRED':b64enc(body)}})};
}
function withItemTimeout(promise, ms){
  let timer;
  const timeout=new Promise((_,rej)=>{ timer=setTimeout(()=>{ const e=new Error('timeout'); e.isTimeout=true; rej(e); },ms); });
  return Promise.race([promise,timeout]).finally(()=>clearTimeout(timer));
}
async function runBatchReports(chain, addresses){
  return mapPool(addresses, BATCH_PARALLEL, async (address)=>{
    try{
      const report=await withItemTimeout(check(chain,address), BATCH_ITEM_TIMEOUT_MS);
      // check() never throws on upstream failure; it returns a report with no sources when every upstream failed.
      if(!report || !Array.isArray(report.sources) || report.sources.length===0) return {address,status:'upstream_failed',reason:'no upstream data source returned data for this address'};
      return {address,status:'ok',report};
    }catch(e){
      if(e&&e.isTimeout) return {address,status:'timeout',reason:'report did not finish within '+(BATCH_ITEM_TIMEOUT_MS/1000)+' seconds'};
      return {address,status:'upstream_failed',reason:String(e&&e.message||e).slice(0,200)};
    }
  });
}
// retry token = base64url(JSON{v,id,chain,addresses,exp}) + "." + base64url(HMAC-SHA256(RETRY_HMAC_KEY, payload))
// id = payment transaction hash. MAC input covers id, chain, sorted failed addresses and expiry.
const b64uEnc=(bytes)=>{ let s=''; for(const b of bytes) s+=String.fromCharCode(b); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const b64uDec=(s)=>{ const t=String(s).replace(/-/g,'+').replace(/_/g,'/'); const bin=atob(t+'==='.slice((t.length+3)%4)); return Uint8Array.from(bin,c=>c.charCodeAt(0)); };
async function retryHmacKey(env){
  const k=env&&env.RETRY_HMAC_KEY;
  if(!k || typeof k!=='string' || k.length<16) return null;
  return crypto.subtle.importKey('raw',new TextEncoder().encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
}
async function makeRetryToken(env, txId, chain, failed){
  try{
    const key=await retryHmacKey(env);
    if(!key || !txId) return null;
    const payload={v:1,id:String(txId),chain,addresses:failed.slice().sort(),exp:Date.now()+RETRY_TTL_MS};
    const body=b64uEnc(new TextEncoder().encode(JSON.stringify(payload)));
    const sig=new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(body)));
    return {token:body+'.'+b64uEnc(sig),expiresAt:new Date(payload.exp).toISOString()};
  }catch{ return null; }
}
async function sha256Hex(s){ const d=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))); return Array.from(d,b=>b.toString(16).padStart(2,'0')).join(''); }
async function consumeRetryToken(env, token, v){
  const reject=(status,error)=>({ok:false,status,error});
  const key=await retryHmacKey(env);
  if(!key) return reject(503,'Retry unavailable: retry signing key is not configured. No free reports served.');
  const db=env&&env[RETRY_D1_BINDING];
  if(!db) return reject(503,'Retry unavailable: retry storage is not configured. No free reports served.');
  const parts=String(token).split('.');
  if(parts.length!==2 || !parts[0] || !parts[1]) return reject(403,'Invalid retry_token');
  let payload, sig;
  try{ sig=b64uDec(parts[1]); payload=JSON.parse(new TextDecoder().decode(b64uDec(parts[0]))); }catch{ return reject(403,'Invalid retry_token'); }
  let valid=false;
  try{ valid=await crypto.subtle.verify('HMAC',key,sig,new TextEncoder().encode(parts[0])); }catch{ valid=false; }
  if(!valid || !payload || typeof payload.id!=='string') return reject(403,'Invalid retry_token signature');
  if(payload.v===1){
    if(!Array.isArray(payload.addresses)) return reject(403,'Invalid retry_token signature');
  }else if(payload.v===2){
    if(!Array.isArray(payload.items) || !payload.items.every(it=>it && typeof it==='object' && typeof it.chain==='string' && typeof it.address==='string')) return reject(403,'Invalid retry_token signature');
  }else return reject(403,'Invalid retry_token signature');
  if(!(Number(payload.exp)>Date.now())) return reject(403,'retry_token expired');
  if(payload.v===1 && v.format!=='items'){
    // unchanged 2.5.x check for old-format requests
    const want=payload.addresses.slice().sort().join(',');
    const got=v.addresses.slice().sort().join(',');
    if(payload.chain!==v.chain || want!==got) return reject(403,'retry_token is only valid for the failed addresses and chain of the original paid batch');
  }else{
    const want=payload.v===1 ? normItemSet(payload.addresses.map(a=>({chain:payload.chain,address:a}))) : normItemSet(payload.items);
    const got=requestItemSet(v);
    if(want!==got) return reject(403,'retry_token is only valid for the failed items (chain + address) of the original paid batch');
  }
  try{
    await db.prepare(RETRY_TABLE_SQL).run();
    await db.prepare('INSERT INTO batch_retry_used(token_id,used_at,expires_at) VALUES(?,?,?)').bind(payload.id,new Date().toISOString(),Number(payload.exp)).run();
  }catch(e){
    if(/UNIQUE|constraint/i.test(String(e&&e.message||e))) return reject(409,'retry_token already used');
    return reject(503,'Retry unavailable: could not record retry use. No free reports served.');
  }
  return {ok:true,id:payload.id};
}
async function batchOutcome(env, v, results, txId, payment){
  const failed=results.filter(r=>r.status!=='ok').map(r=>r.address);
  const out={ok:true,chain:v.chain,count:results.length,okCount:results.length-failed.length,failedCount:failed.length,results,
    pricePerAddressUsdc:batchUsdc(BATCH_PRICE_PER_ADDRESS_ATOMIC),version:VERSION};
  if(v.duplicates.length) out.duplicatesIgnored=v.duplicates;
  if(payment) out.payment=payment;
  if(failed.length){
    const t=await makeRetryToken(env, txId, v.chain, failed);
    if(t){ out.retry_token=t.token; out.retry={addresses:failed,chain:v.chain,expiresAt:t.expiresAt,how:'POST /api/check/batch/full (or MCP full_token_report_batch) with {"chain","addresses":[exactly the failed addresses],"retry_token"}. Free, one use, valid 10 minutes.'}; }
    else out.retry={available:false,reason:'retry tokens are not configured on this server'};
  }
  return out;
}
// Shared core for HTTP and MCP. Returns {status, body, headers}.
async function handlePaidBatch(input, paymentRaw, resourceUrl, kind, env, ctx){
  const v=validateBatchAny(input);
  if(!v.ok){ const {ok,...rest}=v; return {status:v.status,body:rest}; }
  if(input.retry_token!=null && input.retry_token!==''){
    const c=await consumeRetryToken(env, input.retry_token, v);
    if(!c.ok) return {status:c.status,body:{error:c.error}};
    let out;
    if(v.format==='items'){ out=await batchOutcomeItems(env, v, await runBatchItems(v.unique), null, null); }
    else { out=await batchOutcome(env, v, await runBatchReports(v.chain, v.addresses), null, null); }
    out.retryOf=c.id; out.payment={settled:false,retry:true,amount:'0 USDC'};
    return {status:200,body:out};
  }
  if(paymentRaw===undefined||paymentRaw===null||paymentRaw===''){
    const r=await batchRequire402(resourceUrl,undefined,kind,v,env,ctx);
    return {status:402,body:r.body,response:r.response};
  }
  let payload;
  try{ payload=typeof paymentRaw==='string'?b64dec(paymentRaw):paymentRaw; }catch{ const r=await batchRequire402(resourceUrl,'Invalid payment encoding: expected PaymentPayload object or base64 at params._meta["x402/payment"]',kind,v,env,ctx); return {status:402,body:r.body,response:r.response}; }
  const q=batchQuote(v);
  const verified=await verifyPayment(payload,resourceUrl,String(q.totalAtomic));
  if(!verified.ok){ const r=await batchRequire402(resourceUrl,'Payment verification failed: '+verified.error,kind,v,env,ctx); return {status:402,body:r.body,response:r.response}; }
  bump(env,ctx,'verify_ok');
  const results=v.format==='items'?await runBatchItems(v.unique):await runBatchReports(v.chain, v.addresses);
  const settled=await settleVerified(payload,verified.requirements,verified.version);
  if(!settled.ok){ const r=await batchRequire402(resourceUrl,'Payment settlement failed (no reports delivered): '+settled.error,kind,v,env,ctx); return {status:402,body:r.body,response:r.response}; }
  bump(env,ctx,'settle_ok');
  STATS.paidReports++;
  const tx=settled.receipt&&settled.receipt.transaction ? String(settled.receipt.transaction) : 'sha256:'+await sha256Hex(typeof paymentRaw==='string'?paymentRaw:JSON.stringify(paymentRaw));
  const out=v.format==='items'
    ?await batchOutcomeItems(env, v, results, tx, {settled:true,transaction:settled.receipt.transaction||null,payer:settled.receipt.payer||null,amount:q.totalUsdc+' USDC',amountAtomic:String(q.totalAtomic)})
    :await batchOutcome(env, v, results, tx, {settled:true,transaction:settled.receipt.transaction||null,payer:settled.receipt.payer||null,amount:q.totalUsdc+' USDC',amountAtomic:String(q.totalAtomic)});
  return {status:200,body:out,receipt:settled.receipt};
}
async function httpPaidBatch(request, env, ctx){
  if(request.method!=='POST') return json({error:'Use POST with JSON body {"chain":"solana","addresses":[...]}'},405);
  let body; try{ body=await request.json(); }catch{ return json({error:'Invalid JSON body'},400); }
  const sig=request.headers.get('PAYMENT-SIGNATURE')||request.headers.get('payment-signature');
  const v1=request.headers.get('X-PAYMENT')||request.headers.get('x-payment');
  let raw=null;
  if(sig||v1){
    try{ raw=b64dec(sig||v1); if(!sig&&!raw.x402Version) raw={...raw,x402Version:1}; }
    catch{
      const v=validateBatchAny(body);
      if(!v.ok){ const {ok,...rest}=v; return json(rest,v.status); }
      return (await batchRequire402(BATCH_RESOURCE_URL,'Invalid payment header encoding','http',v,env,ctx)).response;
    }
  }
  const r=await handlePaidBatch(body, raw, BATCH_RESOURCE_URL, 'http', env, ctx);
  if(r.status===402) return r.response;
  if(r.receipt) return new Response(JSON.stringify(r.body),{status:200,headers:{'content-type':'application/json',...CORS_HEADERS,'PAYMENT-RESPONSE':b64enc(r.receipt),'X-PAYMENT-RESPONSE':b64enc(r.receipt)}});
  return json(r.body,r.status);
}
export default { async fetch(request,env,ctx){
  GOPLUS_ENV=env;
  const u=new URL(request.url);
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:CORS_HEADERS});
  if(u.pathname==='/manifest.webmanifest') return json({name:'Rug Guard — Free Rug Pull Checker',short_name:'Rug Guard',start_url:'/',display:'standalone',background_color:'#05070c',theme_color:'#05070c',description:'Free rug-pull & honeypot checker for Solana memecoins + EVM.',icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml'}]});
  if(u.pathname==='/favicon.ico'){const b=atob('AAABAAEAQEAAAAEAIABsAgAAFgAAAIlQTkcNChoKAAAADUlIRFIAAABAAAAAQAgGAAAAqmlx3gAAAjNJREFUeJztW0t2wyAMJH3t66Z3ySY3yzlys2xyonZFHqEWCKEZIPas2hcbNIMkZD6nr++f37BjfIw2YDQ+LS+d7zdvO1zwuFyb3zlpQ2BW0hK0YqhCYDXyIehtLnqA1IjF1Riw2CsKsNXYrMRztNi+KUDewCrEc2h4VHPAquRD0Nn+T4BUtZXJR6QctkLjRYAR2Z7dZ96fWAghRz83Au11j8tVFNpUCVqhGe34DCv8nrMAahQ8XNzLni2OMA/wjG2kV7gKgE5oCC91EWDk7NErhFkAL9KlDN1qh0UM6iwQkRtaK1aQoAmgHR22GFABeuOTIYa7AKgCBiXG7hdFDwFGG1ACIwlOK0Akf77foEJMKcAWYZQQ0wlQIomYYaYTQAJqep1KgBH7ENMIMGr3iSJAjRw77lO4CyAteEokW8l7e4pZgNLISKRr/9faR3hKlwfUOrWOYCuZnjCB5YDSklWpqJHIoJJktwCaUOhNZMgk6eIBXiKw4j6FWwhYCba83/O8BNccoInf9Jn4d2vce9YG7klQK8IM5EMgl8LaTM4siyECMBZGvQDzAOt8zv4ihIZAqwhv+TmsFWHUmcRp1gNGgSJAzQtGnkilecDo+V4CNQQsO8Ro0HOAZQ0BiacAzH15iSTrbGLazzELSD+wvYB5MjXFiwDs+Kt9ESL7jKjeF1j9xHiNSzUHrHhfKEJj+3Fl5rg0pbg3uGoYmK7MWBuaDVqb1TdHU8zqEdCrs++K3ZfCfy8vN/Yhz3nLAAAAAElFTkSuQmCC');const a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Response(a,{headers:{'content-type':'image/x-icon','cache-control':'public, max-age=86400'}});}
  if(u.pathname==='/favicon.svg') return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#05070c"/><text x="50" y="68" font-size="54" text-anchor="middle">🛡️</text></svg>',{headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});
  if(u.pathname==='/llms-full.txt') return new Response(LLMS+'\n## Full API\n'+JSON.stringify(OPENAPI,null,2)+'\n', {headers:{'content-type':'text/plain;charset=utf-8','access-control-allow-origin':'*'}});
  if(u.pathname==='/.well-known/ai-plugin.json') return json({schema_version:'v1',name_for_human:'Rug Guard',name_for_model:'rug_guard',description_for_human:'Free rug-pull & honeypot checker for Solana memecoins + EVM.',description_for_model:TOOL_DESC,auth:{type:'none'},api:{type:'openapi',url:'https://rug-guard.wyu84960.workers.dev/openapi.json'},logo_url:'https://rug-guard.wyu84960.workers.dev/og.svg',legal_info_url:'https://rug-guard.wyu84960.workers.dev/'});
  if(u.pathname==='/llms.txt') return new Response(LLMS,{headers:{'content-type':'text/plain;charset=utf-8','access-control-allow-origin':'*'}});
  if(u.pathname==='/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: https://rug-guard.wyu84960.workers.dev/sitemap.xml\n',{headers:{'content-type':'text/plain'}});
  if(u.pathname==='/sitemap.xml') return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://rug-guard.wyu84960.workers.dev/</loc><changefreq>daily</changefreq><priority>1.0</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/solana-rug-checker</loc><priority>0.9</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/honeypot-checker</loc><priority>0.9</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/pump-fun-rug-checker</loc><priority>0.9</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/token-safety-checker</loc><priority>0.9</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/base-rug-checker</loc><priority>0.8</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/bsc-honeypot-checker</loc><priority>0.8</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/mcp-token-safety</loc><priority>0.8</priority></url><url><loc>https://rug-guard.wyu84960.workers.dev/zh</loc><priority>0.8</priority></url></urlset>',{headers:{'content-type':'application/xml'}});
  if(u.pathname==='/openapi.json') return json(OPENAPI);
  if(u.pathname==='/docs') return new Response(DOCS_HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff'}});
  if(u.pathname==='/api/risky-today') return json(await riskyToday(env));
  if(u.pathname==='/api/stats') return json({ok:true,service:'rug-guard',version:VERSION,...STATS,daily:await statsSummary(env),note:'daily counters persisted in D1; in-memory counters are per-isolate and approximate'});
  if(u.pathname==='/mcp'){ if(request.method==='POST'){STATS.mcpCalls++;STATS.checks++;STATS.lastCheckAt=new Date().toISOString();} return mcp(request,env,ctx); }
  if(u.pathname==='/.well-known/mcp/server-card.json'||u.pathname==='/server-card'||u.pathname==='/server-card.json'||u.pathname==='/.well-known/server-card.json') return json(SERVER_CARD);
  if(u.pathname==='/.well-known/mcp.json'||u.pathname==='/server.json'||u.pathname==='/.well-known/mcp') return json(REGISTRY_JSON);
  if(u.pathname==='/agent.json') return json(AGENT_JSON);
  if(u.pathname==='/.well-known/agent.json') return json(AGENT_JSON);
  if(u.pathname==='/.well-known/agent-card.json'||u.pathname==='/agent-card.json') return json(AGENT_CARD);
  if(u.pathname==='/.well-known/ai-catalog.json') return json(AI_CATALOG);
  if(u.pathname==='/api/compare'){
    const chain=(u.searchParams.get('chain')||'solana').trim();
    const list=(u.searchParams.get('addresses')||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,10);
    if(list.length<2) return json({error:'缺少 addresses（至少2个，逗号分隔）'},400);
    STATS.apiChecks+=list.length;STATS.checks+=list.length;STATS.lastCheckAt=new Date().toISOString();
    const results=(await Promise.all(list.map(async a=>{ try{ return simpleReport(await check(chain,a)); }catch(e){ return {address:a,error:String(e)}; } })))
      .sort((x,y)=>(x.riskScore??999)-(y.riskScore??999));
    return json({chain,rankedSafestFirst:results,safest:results[0]||null,version:VERSION});
  }
  if(u.pathname==='/api/check/batch/full') return httpPaidBatch(request,env,ctx);
  if(u.pathname==='/api/check/batch'){
    const chain=(u.searchParams.get('chain')||'solana').trim();
    const list=(u.searchParams.get('addresses')||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,10);
    if(!list.length) return json({error:'缺少 addresses 参数（逗号分隔，最多10个）'},400);
    STATS.apiChecks+=list.length;STATS.checks+=list.length;STATS.lastCheckAt=new Date().toISOString();
    const results=await Promise.all(list.map(async a=>{ try{ return simpleReport(await check(chain,a)); }catch(e){ return {address:a,error:String(e)}; } }));
    return json({chain,count:results.length,results,version:VERSION});
  }
  if(u.pathname==='/api/check'||u.pathname==='/api/check/full'){
    const address=(u.searchParams.get('address')||'').trim();
    const chain=(u.searchParams.get('chain')||'solana').trim();
    if(u.pathname==='/api/check/full'&&!request.headers.get('PAYMENT-SIGNATURE')&&!request.headers.get('payment-signature')&&!request.headers.get('X-PAYMENT')&&!request.headers.get('x-payment')) return require402('https://rug-guard.wyu84960.workers.dev/api/check/full',undefined,env,ctx);
    if(!address) return json({error:'缺少 address 参数'},400);
    const chId=CHAIN_ALIAS[chain.toLowerCase()];
    if(!chId) return json({error:'不支持的链 chain='+chain+'，支持 solana/ethereum/bsc/base/arbitrum/polygon/optimism/avalanche/zksync/linea/scroll/mantle/blast'},400);
    if(!validAddr(chId,address)) return json({error:'地址格式不对（'+CHAIN_NAME[chId]+'）'},400);
    STATS.apiChecks++;STATS.checks++;STATS.lastCheckAt=new Date().toISOString();
    if(u.pathname==='/api/check'){ bump(env,ctx,'api_check'); return json(simpleReport(await check(chain,address))); }
    const resourceUrl='https://rug-guard.wyu84960.workers.dev/api/check/full';
    const paid=await settlePayment(request,resourceUrl,()=>check(chain,address),env,ctx);
    if(!paid.ok) return paid.response;
    const full=paid.produced;
    return new Response(JSON.stringify({...full,payment:{settled:true,transaction:paid.receipt.transaction||null,payer:paid.receipt.payer||null,amount:'0.02 USDC'}}),{headers:{'content-type':'application/json',...CORS_HEADERS,'PAYMENT-RESPONSE':b64enc(paid.receipt),'X-PAYMENT-RESPONSE':b64enc(paid.receipt)}});
  }
  if(u.pathname==='/api/trending'){
    const limit=Number(u.searchParams.get('limit'))||8;
    const tr=await trendingTokens(limit,u.searchParams.get('scores')!=='0',env);
    const tokens=tr.tokens;
    return json({ok:true,source:'DexScreener boosts+profiles + Rug Guard scores (free)',tokens,count:tokens.length,stale:!!tr.stale,...(tr.cachedAt?{cachedAt:tr.cachedAt,ageSeconds:tr.ageSeconds}:{}),...(tr.stale?{staleNote:'Upstream trending sources unavailable; serving last good snapshot.'}:{}),note:'Hot/promoted tokens with risk scores — scan before buying. Not investment advice.',version:VERSION});
  }
  if(u.pathname==='/badge.svg'){
    const addr=(u.searchParams.get('address')||'').trim(),chain=(u.searchParams.get('chain')||'solana').trim();
    let label='Rug Guard',value='free check',color='#059669';
    if(addr){ try{ const r=await check(chain,addr); value='risk '+r.riskScore+'/100'; color=r.riskScore>=70?'#dc2626':r.riskScore>=40?'#d97706':'#059669'; label=(r.token.symbol||'token')+' rug risk'; }catch{} }
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="220" height="28"><rect width="220" height="28" rx="6" fill="#0a101c"/><rect x="118" width="102" height="28" rx="6" fill="'+color+'"/><text x="10" y="19" font-family="sans-serif" font-size="13" fill="#e6eefc">🛡️ '+label.replace(/[<>&]/g,'')+'</text><text x="128" y="19" font-family="sans-serif" font-size="13" font-weight="bold" fill="#fff">'+value+'</text></svg>';
    return new Response(svg,{headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=300','access-control-allow-origin':'*'}});
  }
  if(u.pathname==='/.well-known/x402'||u.pathname==='/.well-known/x402.json'||u.pathname==='/x402.json'){
    const req=await paymentRequirements();
    return json({x402Version:2,version:2,name:'Rug Guard',description:'Free rug-pull & honeypot checker; full report 0.02 USDC via x402 (Base preferred, Solana second).',
      homepage:'https://rug-guard.wyu84960.workers.dev',mcp:'https://rug-guard.wyu84960.workers.dev/mcp',openapi:'https://rug-guard.wyu84960.workers.dev/openapi.json',
      resourceUrls:['https://rug-guard.wyu84960.workers.dev/api/check/full','https://rug-guard.wyu84960.workers.dev/api/check/batch/full'],
      resources:[{url:'https://rug-guard.wyu84960.workers.dev/api/check/full',method:'GET',description:'Full token risk report',mimeType:'application/json',price:'0.02 USDC',accepts:req,
        input:{queryParams:{chain:'solana|ethereum|bsc|base|arbitrum|polygon|optimism|avalanche|zksync|linea|scroll|mantle|blast',address:'token contract address'}}},
      {url:'https://rug-guard.wyu84960.workers.dev/api/check/batch/full',method:'POST',description:'Paid batch full reports, up to 10 items. Pricing: per-item 0.015 USDC, max 10 items, mixed chains allowed. Body {"chain","addresses":[...]} or {"items":[{"chain","address"}]}. Invalid items are rejected before payment.',mimeType:'application/json',price:'0.015 USDC per item',accepts:(await paymentRequirements(String(BATCH_PRICE_PER_ADDRESS_ATOMIC))),
        input:{bodyType:'json',body:{chain:'solana|ethereum|bsc|base|arbitrum|polygon|optimism|avalanche|zksync|linea|scroll|mantle|blast',addresses:['token contract address (1-10)']},alternativeBody:{items:[{chain:'chain name',address:'token contract address'}]}}},
      {url:'https://rug-guard.wyu84960.workers.dev/mcp',method:'POST',type:'mcp',toolName:'full_token_report_batch',description:'Paid MCP tool: batch full reports, 0.015 USDC per valid item (per-item 0.015 USDC, max 10 items, mixed chains allowed). Unpaid tools/call returns PaymentRequired (isError:true); retry with params._meta["x402/payment"].',mimeType:'application/json',price:'0.015 USDC per address',accepts:(await paymentRequirements(String(BATCH_PRICE_PER_ADDRESS_ATOMIC))),
        input:{type:'mcp',toolName:'full_token_report_batch',transport:'streamable-http',inputSchema:{type:'object',properties:{chain:{type:'string'},addresses:{type:'array',items:{type:'string'}},items:{type:'array',items:{type:'object',properties:{chain:{type:'string'},address:{type:'string'}}}}}},example:{chain:'solana',addresses:['DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263']}}},
      {url:'https://rug-guard.wyu84960.workers.dev/mcp',method:'POST',type:'mcp',toolName:'full_token_report',description:'Paid MCP tool: full token risk report. Unpaid tools/call returns PaymentRequired (isError:true); retry with params._meta["x402/payment"].',mimeType:'application/json',price:'0.02 USDC',accepts:req,
        input:{type:'mcp',toolName:'full_token_report',transport:'streamable-http',inputSchema:{type:'object',properties:{chain:{type:'string'},address:{type:'string'}},required:['address']},example:{chain:'solana',address:'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'}}}]});
  }
  if(u.pathname==='/og.svg'){
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#05070c"/><text x="70" y="180" font-family="sans-serif" font-size="54" font-weight="bold" fill="#34d399">🛡️ RUG GUARD · 100% FREE</text><text x="70" y="300" font-family="sans-serif" font-size="92" font-weight="bold" fill="#ffffff">买币前，先查它</text><text x="70" y="420" font-family="sans-serif" font-size="92" font-weight="bold" fill="#34d399">会不会跑路</text><text x="70" y="520" font-family="sans-serif" font-size="36" fill="#a9bddd">Free rug-pull &amp; honeypot check · Solana + EVM · No signup</text></svg>';
    return new Response(svg,{headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});
  }
  if(u.pathname==='/api/health'||u.pathname==='/health') return json({ok:true,service:'rug-guard',version:VERSION,time:new Date().toISOString()});
  if(u.pathname.startsWith('/.well-known/')||u.pathname.startsWith('/api/')||u.pathname.endsWith('.json')) return json({error:'not found',path:u.pathname,discovery:{agent:'https://rug-guard.wyu84960.workers.dev/agent.json',agentCard:'https://rug-guard.wyu84960.workers.dev/.well-known/agent-card.json',serverCard:'https://rug-guard.wyu84960.workers.dev/.well-known/mcp/server-card.json',x402:'https://rug-guard.wyu84960.workers.dev/.well-known/x402.json',openapi:'https://rug-guard.wyu84960.workers.dev/openapi.json',llms:'https://rug-guard.wyu84960.workers.dev/llms.txt'}},404);
  const LANDING={'/solana-rug-checker':'Solana Rug Pull Checker — Free Memecoin & pump.fun Safety Scan | Rug Guard',
   '/honeypot-checker':'Honeypot Checker — Free Token Honeypot Detector for EVM + Solana | Rug Guard',
   '/pump-fun-rug-checker':'pump.fun Rug Checker — Free Solana Memecoin Risk Score | Rug Guard',
   '/token-safety-checker':'Token Safety Checker — Free Crypto Scam & Rug Pull Detector | Rug Guard',
   '/base-rug-checker':'Base Rug Pull Checker — Free Base Memecoin Honeypot Scan | Rug Guard',
   '/bsc-honeypot-checker':'BSC Honeypot Checker — Free BNB Chain Token Safety Scan | Rug Guard',
   '/mcp-token-safety':'MCP Token Safety Server — Free Rug-Pull Check for AI Agents | Rug Guard',
   '/zh':'Rug Guard 免费查跑路盘 — Solana 土狗蜜罐检测，买币前先查'};
  STATS.pageViews++;
  if(LANDING[u.pathname]) return new Response(HTML.replace(/<title>[^<]*<\/title>/,'<title>'+LANDING[u.pathname]+'</title>'),{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'}});
  return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'}});
}};

