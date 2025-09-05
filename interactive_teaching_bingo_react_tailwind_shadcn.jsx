<!-- File: index.html (single file, no build tools) -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Teaching Bingo</title>
  <style>
    :root { --bg:#ffffff; --fg:#111; --muted:#666; --border:#ddd; --primary:#111; }
    html,body{margin:0;padding:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Inter,Arial,sans-serif;background:var(--bg);color:var(--fg);} 
    .container{max-width:1000px;margin:0 auto;padding:16px 20px;}
    h1{font-size:28px;margin:0 0 8px 0}
    .muted{color:var(--muted)}
    .card{border:1px solid var(--border);border-radius:14px;box-shadow:0 1px 2px rgba(0,0,0,.04);}
    .card-h{padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:end;justify-content:space-between;gap:12px}
    .card-c{padding:16px}
    .row{display:grid;gap:16px}
    @media(min-width:960px){.row{grid-template-columns:1.5fr 1fr}}
    .btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border);background:#f8f8f8;border-radius:10px;padding:8px 12px;cursor:pointer}
    .btn.primary{background:var(--primary);color:#fff;border-color:#000}
    .btn:disabled{opacity:.5;cursor:not-allowed}
    .btn + .btn{margin-left:8px}
    .grid{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:1fr;gap:8px}
    .cell{position:relative;border:1px solid var(--border);border-radius:12px;padding:10px;min-height:90px;text-align:left;background:#fff}
    .cell.free{box-shadow:inset 0 0 0 2px #00000020}
    .label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
    .picked{background:#f1f1f1;border-color:#bbb}
    .win{outline:2px solid var(--fg)}
    .x{position:absolute;inset:0;pointer-events:none}
    .x svg{width:100%;height:100%}
    .badge{display:inline-flex;align-items:center;border-radius:999px;font-size:12px;padding:2px 8px;border:1px solid var(--border);background:#f6f6f6}
    .list{font-size:14px;color:var(--muted)}
    .small{font-size:12px}
    .stack{display:flex;flex-wrap:wrap;gap:8px}
    .input{border:1px solid var(--border);border-radius:8px;padding:6px 8px}
    .qr-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:1px dashed var(--border);border-radius:12px;padding:10px}
    .hidden{display:none}
    .tabs{display:flex;gap:8px}
    .tabs button{border:1px solid var(--border);background:#fff;border-radius:10px;padding:6px 10px}
    .tabs .active{background:#111;color:#fff;border-color:#000}
    .foot{margin-top:10px;text-align:center;color:#777;font-size:12px}
    .mono{font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace}
    .grow{flex:1}
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="card-h">
        <div>
          <h1>Teaching Bingo</h1>
          <div class="muted small">Play quick rounds and submit your card.</div>
        </div>
        <div class="tabs">
          <button id="tab-host" class="active">Host</button>
          <button id="tab-player">Player</button>
        </div>
      </div>
      <div class="card-c">
        <div id="panel-host">
          <div class="row">
            <div>
              <div class="stack" style="align-items:center;gap:12px">
                <label class="small" for="session-name">Session name</label>
                <input id="session-name" class="input" value="Quick Practice" />
                <label class="small" for="minutes">Duration</label>
                <input id="minutes" class="input" type="number" min="5" max="30" value="10" style="width:80px"/>
                <button id="start" class="btn primary">Start</button>
                <button id="extend" class="btn">+5 min</button>
                <button id="stop" class="btn">Stop</button>
              </div>
              <div class="stack small" style="margin-top:10px">
                <span><b>Code:</b> <span id="code">—</span></span>
                <span><b>Time left:</b> <span id="time">00:00</span></span>
              </div>
              <div class="stack" style="margin-top:10px">
                <button id="copy-link" class="btn">Copy link</button>
                <button id="download-qr" class="btn">Download QR</button>
              </div>
            </div>
            <div>
              <div class="qr-wrap">
                <div class="small">Share this QR</div>
                <div id="qrcode" style="width:220px;height:220px"></div>
                <div class="small mono" id="share-url" style="max-width:420px;word-break:break-all"></div>
              </div>
            </div>
          </div>
          <details style="margin-top:16px">
            <summary><b>Collect results in Microsoft (easy)</b></summary>
            <ol class="list">
              <li>Make an Excel file in OneDrive or SharePoint. Add a table named <span class="mono">Responses</span> with these columns: <span class="mono">timestamp, sessionId, deviceId, round, seed, bingos, selectedIndices, selectedTexts, endAt</span>.</li>
              <li>Open Power Automate → <b>Create</b> → <b>Automated cloud flow</b> → choose trigger <b>When an HTTP request is received</b>.</li>
              <li>Click <i>Use sample payload to generate schema</i> and paste this sample:
                <pre class="small mono">{
  "sessionId": "ABC123",
  "endAt": 1735707600000,
  "deviceId": "1234-5678-9999-0000",
  "round": 1,
  "seed": 9876543,
  "bingos": 2,
  "selectedIndices": [0,6,12,18,24],
  "selectedTexts": ["Start with a question, poll, or icebreaker"],
  "timestamp": 1735704000000
}</pre>
              </li>
              <li>Add step: <b>Excel Online (Business)</b> → <b>Add a row into a table</b>. Pick your file and the table. Map fields by name.</li>
              <li>Save the flow. Copy the <b>HTTP POST URL</b>. In this page’s code near the top, set <span class="mono">SUBMIT_URL</span> to that link and republish.</li>
            </ol>
            <div class="small muted">Tip: If your flow wants JSON, add a <b>Parse JSON</b> step with <i>Content</i> = <span class="mono">json(triggerBody())</span>.</div>
          </details>
        </div>

        <div id="panel-player" class="hidden">
          <div class="stack small" style="margin-bottom:10px">
            <span><b>Session:</b> <span id="psid">—</span></span>
            <span><b>Time left:</b> <span id="ptime">00:00</span></span>
            <span class="badge">Bingos: <span id="pbingo">0</span></span>
          </div>

          <div class="grid" id="board"></div>

          <div class="stack" style="margin-top:10px">
            <button id="reset" class="btn">Reset Marks</button>
            <button id="newround" class="btn">New Round</button>
            <button id="submit" class="btn primary">Submit Round</button>
            <button id="print" class="btn">Print</button>
          </div>

          <details style="margin-top:12px">
            <summary><b>How to play</b></summary>
            <ol class="list">
              <li>Tap squares you use.</li>
              <li>Five in a row = bingo.</li>
              <li>Submit each round before time ends. You can play again and again!</li>
            </ol>
          </details>
        </div>
      </div>
    </div>
    <div class="foot">Privacy: no names collected. Each device has a random ID.</div>
  </div>

  <!-- QR Code generator (tiny library) -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" integrity="sha512-MBkZ8aKpC9yJ7bOQvQ7r7x/4W2kAZcSUGuK9d8rT4oJQWb4QyyX9+uGqHqk8KWW1l1A1EWmJ9M7r7LrQvO9bWQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
  <script>
  // ===== 1) Settings you change =====
  const SUBMIT_URL = ""; // ← paste your Power Automate HTTP POST URL here when ready

  // ===== 2) Game words (keep the FREE one) =====
  const FREE_LABEL = "FREE SPACE – You already reduce barriers!";
  const TILES = [
    "Let students pick between formats (e.g. video OR essay)",
    "Add a short video or image to explain a complex idea",
    "Encourage group work or peer discussion",
    "Give clear, actionable feedback",
    "Share lecture notes or slides early",
    "Start with a question, poll, or icebreaker",
    "Use examples that connect to students’ real lives",
    FREE_LABEL,
    "Break tasks into smaller steps",
    "Invite students to reflect on what worked for them",
    "Celebrate creativity or humour in class",
    "Define tricky terms or use a glossary",
    "Highlight the “big picture” before details",
    "Provide practice quizzes or past examples",
    "Allow flexible deadlines (when possible)",
    "Invite students to share cultural or personal perspectives",
    "Offer choice in research topics or case studies",
    "Use captions, transcripts, or readable PDFs",
    "Create a sense of belonging and community",
    "Offer in-class and online participation options",
    "Break up long lectures with short activities",
    "Use diverse authors, sources, or case studies",
    "Scaffold tasks with checklists or templates",
    "Promote collaboration over competition",
    "Let students set some of their own goals",
  ];

  // ===== 3) Helpers =====
  const GRID_SIZE = 5, CENTER_INDEX = 12;
  const WIN_LINES = (()=>{ const L=[]; for(let r=0;r<5;r++) L.push([0,1,2,3,4].map(c=>r*5+c)); for(let c=0;c<5;c++) L.push([0,1,2,3,4].map(r=>r*5+c)); L.push([0,6,12,18,24],[4,8,12,16,20]); return L; })();
  function mulberry32(a){return function(){let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}};
  function seededShuffle(arr,seed){const rng=mulberry32(seed),a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a;}
  function randomSeed(){return Math.floor(Math.random()*2**31)}
  function labelForIndex(i){const col=i%5,row=Math.floor(i/5),letters=['B','I','N','G','O']; return letters[col]+(row+1);} 
  function uuid(){return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));}
  function fmt(ms){const s=Math.ceil(ms/1000);const m=Math.floor(s/60);const r=s%60;return String(m).padStart(2,'0')+":"+String(r).padStart(2,'0');}

  // ===== 4) Tabs =====
  const panelHost=document.getElementById('panel-host');
  const panelPlayer=document.getElementById('panel-player');
  const tabHost=document.getElementById('tab-host');
  const tabPlayer=document.getElementById('tab-player');
  tabHost.onclick=()=>{tabHost.classList.add('active');tabPlayer.classList.remove('active');panelHost.classList.remove('hidden');panelPlayer.classList.add('hidden');}
  tabPlayer.onclick=()=>{tabPlayer.classList.add('active');tabHost.classList.remove('active');panelPlayer.classList.remove('hidden');panelHost.classList.add('hidden');}

  // ===== 5) Host bits =====
  const startBtn=document.getElementById('start');
  const extendBtn=document.getElementById('extend');
  const stopBtn=document.getElementById('stop');
  const minutesEl=document.getElementById('minutes');
  const sessionName=document.getElementById('session-name');
  const codeEl=document.getElementById('code');
  const timeEl=document.getElementById('time');
  const shareUrlEl=document.getElementById('share-url');
  const copyLinkBtn=document.getElementById('copy-link');
  const downloadQRBtn=document.getElementById('download-qr');
  let activeSid=localStorage.getItem('bingo:sid')||'';
  let endAt=Number(localStorage.getItem('bingo:endAt')||0);
  const qrel=document.getElementById('qrcode');
  let qr=null;

  function generateShortCode(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<6;i++) s+=A[Math.floor(Math.random()*A.length)];return s}
  function updateHostUI(){
    codeEl.textContent=activeSid||'—';
    const left=Math.max(0,endAt-Date.now());
    timeEl.textContent=fmt(left);
    const url = new URL(window.location.href);
    url.searchParams.set('mode','play');
    if(activeSid) url.searchParams.set('sid',activeSid); else url.searchParams.delete('sid');
    if(endAt) url.searchParams.set('until',String(endAt)); else url.searchParams.delete('until');
    const link = url.toString();
    shareUrlEl.textContent = link;
    if(!qr){ qr = new QRCode(qrel,{text:link,width:220,height:220}); } else { qrel.innerHTML=''; qr = new QRCode(qrel,{text:link,width:220,height:220}); }
  }
  function saveHost(){ localStorage.setItem('bingo:sid',activeSid); localStorage.setItem('bingo:endAt',String(endAt)); }

  startBtn.onclick=()=>{ activeSid=generateShortCode(); endAt=Date.now()+Number(minutesEl.value||10)*60000; saveHost(); updateHostUI(); };
  extendBtn.onclick=()=>{ if(!endAt) return; endAt = Math.max(Date.now(),endAt)+5*60000; saveHost(); updateHostUI(); };
  stopBtn.onclick=()=>{ endAt=Date.now(); saveHost(); updateHostUI(); };
  copyLinkBtn.onclick=async()=>{ try{ await navigator.clipboard.writeText(shareUrlEl.textContent); }catch{} };
  downloadQRBtn.onclick=()=>{ try{ const img=qrel.querySelector('img')||qrel.querySelector('canvas'); if(!img) return; const a=document.createElement('a'); a.download=`bingo-${activeSid}.png`; a.href=img.src||img.toDataURL(); a.click(); }catch{} };

  setInterval(()=>{ if(endAt){ updateHostUI(); } },1000);
  updateHostUI();

  // ===== 6) Player bits =====
  const urlp=new URLSearchParams(location.search);
  const sidFromUrl=urlp.get('sid')||'';
  const untilFromUrl=Number(urlp.get('until')||0);
  const pSidEl=document.getElementById('psid');
  const pTimeEl=document.getElementById('ptime');
  const pBingoEl=document.getElementById('pbingo');
  const boardEl=document.getElementById('board');
  const resetBtn=document.getElementById('reset');
  const newRoundBtn=document.getElementById('newround');
  const submitBtn=document.getElementById('submit');
  const printBtn=document.getElementById('print');
  const deviceId = localStorage.getItem('bingo:device') || (localStorage.setItem('bingo:device', uuid()), localStorage.getItem('bingo:device'));

  let sid = sidFromUrl || localStorage.getItem('bingo:play:sid') || '';
  let until = untilFromUrl || Number(localStorage.getItem('bingo:play:until')||0);
  function savePlayer(){ localStorage.setItem('bingo:play:sid',sid||''); localStorage.setItem('bingo:play:until',String(until||0)); }
  savePlayer();

  // Build board
  let seed = Number(localStorage.getItem(`bingo:seed:${sid}`)) || randomSeed();
  let selected = JSON.parse(localStorage.getItem(`bingo:selected:${sid}`) || '[]');
  if(!selected.includes(CENTER_INDEX)) selected.push(CENTER_INDEX);

  function makeBoard(){
    const others = TILES.filter(t=>t!==FREE_LABEL);
    const shuffled = seededShuffle(others, seed);
    const arr = shuffled.slice(0,25);
    arr.splice(CENTER_INDEX,0,FREE_LABEL); arr.length=25; return arr;
  }
  let board = makeBoard();

  function renderBoard(){
    boardEl.innerHTML='';
    const highlight = new Set();
    // compute wins
    const set = new Set(selected);
    const wins = WIN_LINES.filter(line=>line.every(i=>set.has(i)));
    wins.forEach(line=>line.forEach(i=>highlight.add(i)));
    pBingoEl.textContent = String(wins.length);
    board.forEach((text,idx)=>{
      const cell=document.createElement('button');
      cell.className='cell'+(text===FREE_LABEL?' free':'')+(selected.includes(idx)?' picked':'')+(highlight.has(idx)?' win':'');
      cell.setAttribute('aria-pressed', selected.includes(idx)?'true':'false');
      cell.onclick=()=>{ if(idx===CENTER_INDEX) return; const k=selected.indexOf(idx); if(k>=0) selected.splice(k,1); else selected.push(idx); saveSelection(); renderBoard(); };
      const lab=document.createElement('div'); lab.className='label'; lab.textContent=labelForIndex(idx); cell.appendChild(lab);
      const txt=document.createElement('div'); txt.textContent=text; cell.appendChild(txt);
      if(selected.includes(idx)){
        const x=document.createElement('div'); x.className='x'; x.innerHTML='<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="100" y2="100" stroke="black" stroke-width="2"/><line x1="0" y1="100" x2="100" y2="0" stroke="black" stroke-width="2"/></svg>';
        cell.appendChild(x);
      }
      boardEl.appendChild(cell);
    });
  }
  function saveSelection(){ localStorage.setItem(`bingo:selected:${sid}`, JSON.stringify(selected)); }
  function newRound(){ seed = randomSeed(); localStorage.setItem(`bingo:seed:${sid}`, String(seed)); selected=[CENTER_INDEX]; saveSelection(); board=makeBoard(); renderBoard(); }
  function resetMarks(){ selected=[CENTER_INDEX]; saveSelection(); renderBoard(); }

  resetBtn.onclick=resetMarks;
  newRoundBtn.onclick=newRound;
  printBtn.onclick=()=>window.print();

  // Submit
  function nextRoundNumber(){ const key=`bingo:round:${sid}`; const n=Number(localStorage.getItem(key)||0)+1; localStorage.setItem(key,String(n)); return n; }
  submitBtn.onclick=()=>{
    if(!sid || !until || Date.now()>until){ alert('Time is up or no session.'); return; }
    const set = Array.from(new Set(selected)).sort((a,b)=>a-b);
    const payload = {
      sessionId: sid,
      endAt: until,
      deviceId: deviceId,
      round: nextRoundNumber(),
      seed: seed,
      bingos: countBingos(set),
      selectedIndices: set,
      selectedTexts: set.map(i=>board[i]),
      timestamp: Date.now()
    };
    if(!SUBMIT_URL){ alert('Saved locally (no online link set).'); console.log('Submission payload', payload); return; }
    fetch(SUBMIT_URL, { method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify(payload) })
      .then(()=> alert('Thanks! Round submitted.'))
      .catch(()=> { alert('Could not submit. Logged to console.'); console.log('Submission payload (fallback)', payload); });
  };
  function countBingos(sels){ const set=new Set(sels); return WIN_LINES.filter(line=>line.every(i=>set.has(i))).length; }

  // Time + session display
  function tick(){ const left=Math.max(0,(until||0)-Date.now()); pTimeEl.textContent = fmt(left); pSidEl.textContent = sid || '—'; }
  setInterval(tick,1000); tick();

  // Auto-open Player tab if link has sid
  if(sid){ tabPlayer.click(); }

  renderBoard();
  </script>
</body>
</html>
