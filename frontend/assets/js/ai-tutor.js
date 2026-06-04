// ai-tutor.js — IQ Pathshala v3 AI Tutor
// Streams from /api/ai/chat, /api/ai/quiz, /api/ai/tool

const S = {
  keys:      JSON.parse(localStorage.getItem('iqn_keys')||'{}'),
  model:     localStorage.getItem('iqn_model')    ||'claude-sonnet-4-20250514',
  label:     localStorage.getItem('iqn_label')    ||'Claude Sonnet 4',
  color:     localStorage.getItem('iqn_color')    ||'#c9a84c',
  provider:  localStorage.getItem('iqn_provider') ||'anthropic',
  vision:    localStorage.getItem('iqn_vision')   !=='0',
  mode:      'student', subject:'All', cls:'10',
  stepMode:  false, hindiMode:false, sysPrompt:'',
  temperature:0.7, maxTokens:4096, autoTitle:true, latex:true,
  msgWidth:820, fontSize:15,
  convs:     JSON.parse(localStorage.getItem('iqn_convs')||'[]'),
  activeId:  null, messages:[],
  streaming: false, abortCtrl:null,
  files:[], quizQs:[], quizIdx:0, quizRight:0, quizWrong:0,
  toolOutput:'', toolTitle:'', recognition:null, recording:false,
};

const $  = id => document.getElementById(id);
const dom = {
  sidebar:$('sidebar'), sidebarToggle:$('sidebar-toggle'),
  newChatBtn:$('new-chat-btn'), searchInput:$('search-input'),
  convList:$('conv-list'), pillStudent:$('pill-student'), pillTeacher:$('pill-teacher'),
  settingsBtn:$('settings-btn'), exportBtn:$('export-btn'),
  modelSel:$('model-sel'), modelCurr:$('model-curr'),
  modelLbl:$('model-lbl'), modelDot:$('model-dot'), modelDrop:$('model-drop'),
  clsSel:$('cls-sel'), stepBtn:$('step-btn'), hindiBtn:$('hindi-btn'), sysBtn:$('sys-btn'),
  sysBar:$('sys-bar'), sysInput:$('sys-input'), sysApply:$('sys-apply'),
  visionAlert:$('vision-alert'), vaMsg:$('va-msg'), vaSwitch:$('va-switch'), vaClose:$('va-close'),
  welcome:$('welcome'), messages:$('messages'), msgList:$('msg-list'),
  fileInput:$('file-input'), scanInput:$('scan-input'), scanWelcome:$('scan-welcome'),
  filePreview:$('file-preview'), msgInput:$('msg-input'),
  charCt:$('char-ct'), tempSlider:$('temp-slider'), tempVal:$('temp-val'),
  sendBtn:$('send-btn'), stopBtn:$('stop-btn'), voiceBtn:$('voice-btn'),
  ctxStatus:$('ctx-status'), ocrStatus:$('ocr-status'),
  ocrOverlay:$('ocr-overlay'), ocrProgText:$('ocr-prog-text'), ocrProgFill:$('ocr-prog-fill'),
  settingsModal:$('settings-modal'), closeSettings:$('close-settings'),
  exportModal:$('export-modal'), closeExport:$('close-export'),
  toolModal:$('tool-modal'), closeToolModal:$('close-tool-modal'),
  toolModalTitle:$('tool-modal-title'), toolModalBody:$('tool-modal-body'),
  genQuizBtn:$('gen-quiz-btn'), quizArea:$('quiz-area'),
  progFill:$('prog-fill'), qpcTitle:$('qpc-title'),
  scCorrect:$('sc-correct'), scTotal:$('sc-total'), scWrong:$('sc-wrong'),
  quizQPanel:$('quiz-q-panel'), quizResult:$('quiz-result'),
  toolOutput:$('tool-output'), toTitle:$('to-title'), toBody:$('to-body'),
  toCopy:$('to-copy'), toDownload:$('to-download'), toChat:$('to-chat'),
};

// ── INIT ──────────────────────────────────────────────────────────────
function init() {
  applyModelUI(); renderSidebar(); loadSettingsForm(); bindEvents(); updateCtxStatus();
  checkServerKey(); dom.msgInput.focus();
}

async function checkServerKey() {
  try {
    const r = await fetch('/api/ai/health', { headers: authHeaders() });
    const d = await r.json();
    if (d?.hasServerKey && !S.keys[S.provider])
      toast('✓ School AI key active — start chatting!', 'success');
  } catch {}
}

function authHeaders(extra={}) {
  const token = localStorage.getItem('iqp_token') || localStorage.getItem('token') || '';
  const h = { 'Content-Type':'application/json', 'Authorization':`Bearer ${token}`, ...extra };
  if (S.keys[S.provider]) h['x-ai-key'] = S.keys[S.provider];
  return h;
}

// ── EVENTS ────────────────────────────────────────────────────────────
function bindEvents() {
  dom.sidebarToggle.addEventListener('click', () => {
    if (window.innerWidth<=700) dom.sidebar.classList.toggle('mobile-open');
    else dom.sidebar.classList.toggle('collapsed');
  });
  dom.newChatBtn.addEventListener('click', newChat);
  dom.searchInput.addEventListener('input', () => renderSidebar(dom.searchInput.value));
  dom.pillStudent.addEventListener('click', () => setMode('student'));
  dom.pillTeacher.addEventListener('click', () => { setMode('teacher'); showPage('tools'); });
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));

  // Model selector
  dom.modelCurr.addEventListener('click', e => { e.stopPropagation(); dom.modelDrop.classList.toggle('open'); });
  document.addEventListener('click', e => { if (!dom.modelSel.contains(e.target)) dom.modelDrop.classList.remove('open'); });
  document.querySelectorAll('.mdo').forEach(el => el.addEventListener('click', () => {
    S.model=el.dataset.model; S.label=el.dataset.label;
    S.color=el.dataset.color; S.provider=el.dataset.provider;
    S.vision=el.dataset.vision==='1';
    localStorage.setItem('iqn_model',S.model); localStorage.setItem('iqn_label',S.label);
    localStorage.setItem('iqn_color',S.color); localStorage.setItem('iqn_provider',S.provider);
    localStorage.setItem('iqn_vision',S.vision?'1':'0');
    applyModelUI(); dom.modelDrop.classList.remove('open'); updateCtxStatus();
    if (S.files.some(f=>f.isImage) && !S.vision) showVisionAlert();
  }));

  // Subjects
  document.querySelectorAll('.schip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.schip').forEach(x=>x.classList.remove('active'));
    c.classList.add('active'); S.subject=c.dataset.subj; updateCtxStatus();
  }));

  dom.clsSel.addEventListener('change', () => { S.cls=dom.clsSel.value; updateCtxStatus(); updateJeeNeetStarters(); });
  dom.stepBtn.addEventListener('click',  () => { S.stepMode=!S.stepMode;  dom.stepBtn.classList.toggle('active',S.stepMode); });
  dom.hindiBtn.addEventListener('click', () => { S.hindiMode=!S.hindiMode; dom.hindiBtn.classList.toggle('active',S.hindiMode); });
  dom.sysBtn.addEventListener('click', () => {
    dom.sysBar.classList.toggle('hidden');
    dom.sysBtn.classList.toggle('active', !dom.sysBar.classList.contains('hidden'));
    if (!dom.sysBar.classList.contains('hidden')) dom.sysInput.focus();
  });
  dom.sysApply.addEventListener('click', () => {
    S.sysPrompt=dom.sysInput.value.trim();
    dom.sysBar.classList.add('hidden'); dom.sysBtn.classList.remove('active');
    toast('System prompt applied ✓','success');
  });

  // Vision alert
  dom.vaClose.addEventListener('click', () => dom.visionAlert.classList.add('hidden'));
  dom.vaSwitch.addEventListener('click', () => {
    for (const p of ['anthropic','openai','google']) {
      const best = { anthropic:{model:'claude-sonnet-4-20250514',label:'Claude Sonnet 4',color:'#c9a84c'}, openai:{model:'gpt-4o',label:'GPT-4o',color:'#10a37f'}, google:{model:'gemini-2.5-flash',label:'Gemini 2.5 Flash',color:'#4285f4'} }[p];
      S.provider=p; S.model=best.model; S.label=best.label; S.color=best.color; S.vision=true;
      localStorage.setItem('iqn_model',S.model); localStorage.setItem('iqn_label',S.label);
      localStorage.setItem('iqn_provider',S.provider); localStorage.setItem('iqn_vision','1');
      applyModelUI(); updateCtxStatus();
      dom.visionAlert.classList.add('hidden');
      toast(`Switched to ${S.label} (Vision ✓)`,'success'); return;
    }
    openSettings();
  });

  // Input
  dom.msgInput.addEventListener('input', onInputChange);
  dom.msgInput.addEventListener('keydown', e => { if (e.key==='Enter'&&!e.shiftKey) { e.preventDefault(); doSend(); } });
  dom.tempSlider.addEventListener('input', () => { S.temperature=+dom.tempSlider.value; dom.tempVal.textContent=S.temperature; });
  dom.sendBtn.addEventListener('click', doSend);
  dom.stopBtn.addEventListener('click', () => { S.abortCtrl?.abort(); finishStream(); });
  dom.voiceBtn.addEventListener('click', toggleVoice);
  dom.fileInput.addEventListener('change',   e => handleFiles(e.target.files, false));
  dom.scanInput.addEventListener('change',   e => handleFiles(e.target.files, true));
  dom.scanWelcome.addEventListener('change', e => handleFiles(e.target.files, true));

  // Feature cards + starters
  document.querySelectorAll('.feat-card').forEach(card => card.addEventListener('click', () => {
    if (card.dataset.page) { showPage(card.dataset.page); return; }
    const prompts = { solve:'Solve step by step with LaTeX:\n\n', concept:'Explain the concept of: ', formula:'All important formulas for (use LaTeX): ', hindi:'Yeh concept Hindi mein samjhao: ', photo:'' };
    dom.msgInput.value = prompts[card.dataset.prompt]||''; onInputChange();
    if (card.dataset.prompt==='photo') dom.fileInput.click(); else dom.msgInput.focus();
  }));
  document.querySelectorAll('.starter').forEach(btn => btn.addEventListener('click', () => { dom.msgInput.value=btn.dataset.p; onInputChange(); doSend(); }));

  // Settings
  dom.settingsBtn.addEventListener('click', openSettings);
  dom.closeSettings.addEventListener('click', () => dom.settingsModal.classList.add('hidden'));
  dom.settingsModal.querySelector('.modal-bg').addEventListener('click', () => dom.settingsModal.classList.add('hidden'));
  $('save-settings-btn').addEventListener('click', saveSettings);
  $('clear-all-btn').addEventListener('click', clearAll);
  document.querySelectorAll('.stab').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.stab').forEach(b=>b.classList.toggle('active',b===btn));
    document.querySelectorAll('.stab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${btn.dataset.tab}`));
  }));
  document.querySelectorAll('.sopt[data-size]').forEach(b => b.addEventListener('click', () => {
    S.fontSize=+b.dataset.size; document.documentElement.style.fontSize=S.fontSize+'px';
    document.querySelectorAll('.sopt[data-size]').forEach(x=>x.classList.toggle('active',x===b));
  }));
  document.querySelectorAll('.sopt[data-width]').forEach(b => b.addEventListener('click', () => {
    S.msgWidth=+b.dataset.width; document.documentElement.style.setProperty('--mw',S.msgWidth+'px');
    document.querySelectorAll('.sopt[data-width]').forEach(x=>x.classList.toggle('active',x===b));
  }));
  document.querySelectorAll('.test-btn').forEach(btn => btn.addEventListener('click', async () => {
    const p=btn.dataset.p, key=$(`key-${p}`)?.value?.trim();
    if (!key) { toast('Enter a key first','error'); return; }
    btn.textContent='...'; btn.disabled=true;
    try {
      const r = await fetch('/api/ai/health', { headers: authHeaders({'x-ai-key':key}) });
      const ok = r.ok;
      btn.textContent=ok?'✓ Valid':'✗ Invalid'; btn.className=`test-btn ${ok?'ok':'fail'}`;
      toast(ok?`${p} key valid ✓`:`${p} key invalid`, ok?'success':'error');
    } catch { btn.textContent='✗ Error'; btn.className='test-btn fail'; }
    setTimeout(()=>{ btn.textContent='Test'; btn.className='test-btn'; btn.disabled=false; },3000);
  }));

  // Export
  dom.exportBtn.addEventListener('click', () => dom.exportModal.classList.remove('hidden'));
  dom.closeExport.addEventListener('click', () => dom.exportModal.classList.add('hidden'));
  dom.exportModal.querySelector('.modal-bg').addEventListener('click', () => dom.exportModal.classList.add('hidden'));
  $('exp-json').addEventListener('click', () => doExport('json'));
  $('exp-md').addEventListener('click',   () => doExport('md'));
  $('exp-txt').addEventListener('click',  () => doExport('txt'));

  // Tool modal
  dom.closeToolModal.addEventListener('click', () => dom.toolModal.classList.add('hidden'));
  dom.toolModal.querySelector('.modal-bg').addEventListener('click', () => dom.toolModal.classList.add('hidden'));
  document.querySelectorAll('.tool-card').forEach(c => c.addEventListener('click', () => openToolModal(c.dataset.tool)));
  dom.toCopy.addEventListener('click',     () => navigator.clipboard.writeText(S.toolOutput).then(()=>toast('Copied!','success')));
  dom.toDownload.addEventListener('click', () => {
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([S.toolOutput],{type:'text/plain'}));
    a.download=(S.toolTitle||'output').replace(/\W+/g,'_')+'.txt'; a.click(); toast('Downloaded!','success');
  });
  dom.toChat.addEventListener('click', () => {
    dom.msgInput.value=`Review this content:\n\n${S.toolOutput.slice(0,600)}`;
    onInputChange(); showPage('chat'); newChat(); setTimeout(doSend,300);
  });
  dom.genQuizBtn.addEventListener('click', generateQuiz);
}

// ── INPUT ─────────────────────────────────────────────────────────────
function onInputChange() {
  const v=dom.msgInput.value;
  dom.charCt.textContent=v.length;
  dom.msgInput.style.height='auto';
  dom.msgInput.style.height=Math.min(dom.msgInput.scrollHeight,200)+'px';
  dom.sendBtn.disabled=(!v.trim()&&!S.files.length)||S.streaming;
}

// ── FILES + OCR ───────────────────────────────────────────────────────
async function handleFiles(fileList, runOcr=false) {
  if (!fileList?.length) return;
  const files=Array.from(fileList);
  for (const file of files) {
    if (S.files.find(f=>f.name===file.name)) continue;
    const isImage=file.type.startsWith('image/');
    const b64=await readB64(file);
    S.files.push({ name:file.name, type:file.type, size:file.size, isImage, b64, thumb:isImage?`data:${file.type};base64,${b64}`:null });
    if (isImage&&!S.vision) showVisionAlert();
  }
  renderFilePreview(); onInputChange();
  if (runOcr) {
    showPage('chat'); dom.welcome.classList.add('hidden'); dom.messages.classList.remove('hidden');
    for (const f of files.filter(x=>x.type.startsWith('image/'))) await runOCR(f);
  }
}

function readB64(file) {
  return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=e=>res(e.target.result.split(',')[1]); r.onerror=rej; r.readAsDataURL(file); });
}

async function runOCR(file) {
  dom.ocrOverlay.classList.remove('hidden'); dom.ocrStatus.classList.remove('hidden');
  dom.ocrProgText.textContent='Loading OCR engine...'; dom.ocrProgFill.style.width='0%';
  try {
    const worker=await Tesseract.createWorker('eng+hin',1,{
      logger:m=>{ if (m.status==='recognizing text') { const p=Math.round(m.progress*100); dom.ocrProgFill.style.width=p+'%'; dom.ocrProgText.textContent=`Reading image... ${p}%`; } else dom.ocrProgText.textContent=m.status; }
    });
    const result=await worker.recognize(file); await worker.terminate();
    const text=result.data.text?.trim();
    dom.ocrOverlay.classList.add('hidden'); dom.ocrStatus.classList.add('hidden');
    if (text&&text.length>8) {
      const cur=dom.msgInput.value.trim();
      dom.msgInput.value=(cur?cur+'\n\n':'')+`[Question from image]\n${text}\n\nPlease solve this step by step with full working.`;
      onInputChange(); toast('✓ Text extracted from image! Review and send.','success');
    } else {
      dom.msgInput.value=dom.msgInput.value.trim()||'Please read this question from the image and solve it step by step.';
      onInputChange(); toast('Image attached — AI will read and solve it.','');
    }
  } catch {
    dom.ocrOverlay.classList.add('hidden'); dom.ocrStatus.classList.add('hidden');
    dom.msgInput.value=dom.msgInput.value.trim()||'Please read this question from the image and solve it step by step.';
    onInputChange(); toast('Image attached — AI will solve it visually.','');
  }
}

function renderFilePreview() {
  if (!S.files.length) { dom.filePreview.classList.add('hidden'); dom.filePreview.innerHTML=''; return; }
  dom.filePreview.classList.remove('hidden');
  dom.filePreview.innerHTML=S.files.map((f,i)=>`
    <div class="fp-chip">
      ${f.isImage&&f.thumb?`<img class="fp-img-thumb" src="${f.thumb}" alt="${esc(f.name)}">`:`<span>${f.isImage?'🖼️':'📄'}</span>`}
      <span>${esc(f.name)}</span>
      <button class="fp-rm" onclick="removeFile(${i})">✕</button>
    </div>`).join('');
}
window.removeFile=i=>{ S.files.splice(i,1); renderFilePreview(); onInputChange(); };

function showVisionAlert() {
  dom.vaMsg.textContent=`⚠️ ${S.label} doesn't support images.`;
  dom.vaSwitch.textContent='→ Switch to Claude (Vision ✓)';
  dom.visionAlert.classList.remove('hidden');
}

// ── SEND ──────────────────────────────────────────────────────────────
async function doSend() {
  const text=dom.msgInput.value.trim();
  if ((!text&&!S.files.length)||S.streaming) return;

  showPage('chat'); dom.welcome.classList.add('hidden'); dom.messages.classList.remove('hidden');
  if (!S.activeId) createConv();

  let content=[];
  for (const f of S.files) { if (f.isImage) content.push({type:'image',source:{type:'base64',media_type:f.type,data:f.b64}}); }
  if (text) content.push({type:'text',text});
  if (content.length===1&&content[0].type==='text') content=text;

  const userMsg={ id:uid(), role:'user', content, display:text, files:S.files.map(f=>({name:f.name,type:f.type,isImage:f.isImage,thumb:f.thumb})), ts:Date.now() };
  S.messages.push(userMsg); renderUserMsg(userMsg);

  dom.msgInput.value=''; dom.msgInput.style.height='auto';
  dom.charCt.textContent='0'; dom.sendBtn.disabled=true;
  dom.visionAlert.classList.add('hidden');
  S.files=[]; renderFilePreview(); saveConv(); renderSidebar();

  await streamFromBackend();

  if (S.autoTitle&&S.messages.length===2) {
    const txt=typeof S.messages[0].content==='string'?S.messages[0].content:S.messages[0].display||'';
    const conv=S.convs.find(c=>c.id===S.activeId);
    if (conv&&conv.title==='New Conversation') { conv.title=txt.slice(0,52)+(txt.length>52?'…':''); persistConvs(); renderSidebar(); }
  }
}

async function streamFromBackend() {
  S.streaming=true; dom.sendBtn.disabled=true; dom.stopBtn.classList.remove('hidden');
  const thinkEl=appendThinking(); let full='', msgEl=null, contentEl=null;
  S.abortCtrl=new AbortController();

  try {
    const res=await fetch('/api/ai/chat',{
      method:'POST', headers:authHeaders(), signal:S.abortCtrl.signal,
      body:JSON.stringify({ messages:S.messages.map(m=>({role:m.role,content:m.content})), mode:S.mode, cls:S.cls, subject:S.subject, stepMode:S.stepMode, hindiMode:S.hindiMode, sysPrompt:S.sysPrompt, temperature:S.temperature, maxTokens:S.maxTokens })
    });
    if (!res.ok) { const e=await res.json().catch(()=>({})); throw new Error(e.message||`Server error ${res.status}`); }

    const reader=res.body.getReader(); const dec=new TextDecoder(); let buf='';
    while (true) {
      const {done,value}=await reader.read(); if (done) break;
      buf+=dec.decode(value,{stream:true}); const lines=buf.split('\n'); buf=lines.pop();
      for (const line of lines) {
        if (line.startsWith('event:')) continue;
        if (!line.startsWith('data: ')) continue;
        const data=line.slice(6).trim();
        if (!data||data==='{}') continue;
        try {
          const ev=JSON.parse(data);
          if (ev.text!==undefined) {
            thinkEl?.remove(); full+=ev.text;
            if (!msgEl) { const r=createAssistantMsg(); msgEl=r.el; contentEl=r.contentEl; }
            contentEl.innerHTML=renderMD(full)+'<span class="stream-cur"></span>'; scrollBottom();
          }
          if (ev.message) throw new Error(ev.message);
        } catch(pe) { if (pe.message&&pe.message!=='JSON parse') throw pe; }
      }
    }
    finalize();
  } catch(err) {
    if (err.name==='AbortError') { finalize(); return; }
    thinkEl?.remove(); appendErrMsg(err.message); finishStream();
    return;
  }

  function finalize() {
    thinkEl?.remove();
    if (contentEl&&full) { contentEl.innerHTML=renderMD(full); addMsgActions(msgEl,full); S.messages.push({id:uid(),role:'assistant',content:full,model:S.label,ts:Date.now()}); saveConv(); }
    finishStream();
  }
}

function finishStream() {
  S.streaming=false; S.abortCtrl=null;
  dom.stopBtn.classList.add('hidden');
  dom.sendBtn.disabled=!dom.msgInput.value.trim()&&!S.files.length;
  scrollBottom();
}

// ── MESSAGE RENDERING ─────────────────────────────────────────────────
function renderUserMsg(msg) {
  const el=document.createElement('div'); el.className='msg user';
  const filesHtml=(msg.files||[]).map(f=>
    f.isImage&&f.thumb
      ?`<div class="msg-img-wrap"><img class="msg-img" src="${f.thumb}" alt="${esc(f.name)}"><span class="msg-img-lbl">📷 ${esc(f.name)}</span></div>`
      :`<div style="display:inline-flex;align-items:center;gap:6px;background:var(--blue-d);border-radius:6px;padding:3px 9px;margin-bottom:7px;font-size:12px;color:var(--blue)">📄 ${esc(f.name)}</div>`
  ).join('');
  el.innerHTML=`
    <div class="msg-av">U</div>
    <div class="msg-body">
      <div class="msg-header">
        <span class="msg-name">You</span>
        <span class="msg-badge ${S.mode==='teacher'?'teacher':''}">${S.mode}</span>
        <span class="msg-time">${tstr()}</span>
      </div>
      <div class="msg-content user-bubble">${filesHtml}${msg.display?`<p>${esc(msg.display).replace(/\n/g,'<br>')}</p>`:''}</div>
    </div>`;
  dom.msgList.appendChild(el); scrollBottom();
}

function createAssistantMsg() {
  const el=document.createElement('div'); el.className='msg assistant';
  el.innerHTML=`
    <div class="msg-av">🎓</div>
    <div class="msg-body">
      <div class="msg-header">
        <span class="msg-name">IQ Pathshala AI</span>
        <span class="msg-model">${esc(S.label)}</span>
        <span class="msg-time">${tstr()}</span>
      </div>
      <div class="msg-content"></div>
      <div class="msg-actions"></div>
    </div>`;
  dom.msgList.appendChild(el); scrollBottom();
  return {el, contentEl:el.querySelector('.msg-content')};
}

function appendThinking() {
  const el=document.createElement('div'); el.className='msg assistant';
  el.innerHTML=`<div class="msg-av">🎓</div><div class="msg-body"><div class="msg-header"><span class="msg-name">IQ Pathshala AI</span><span class="msg-model">${esc(S.label)}</span></div><div class="thinking-dots"><div class="td"></div><div class="td"></div><div class="td"></div></div></div>`;
  dom.msgList.appendChild(el); scrollBottom(); return el;
}

function appendErrMsg(txt) {
  const el=document.createElement('div'); el.className='msg assistant';
  el.innerHTML=`<div class="msg-av">⚠️</div><div class="msg-body"><div class="msg-header"><span class="msg-name">Error</span></div><div class="msg-content" style="color:var(--red);background:var(--red-d);border:1px solid rgba(248,113,113,.25);border-radius:11px;padding:13px"><strong>⚠️ ${esc(txt)}</strong><br><br><small>Check your API key in <button onclick="openSettings()" style="background:none;border:none;color:var(--gold);cursor:pointer;text-decoration:underline;font-size:inherit">Settings</button> — or ask your teacher to set the server key.</small></div></div>`;
  dom.msgList.appendChild(el); scrollBottom();
}

function addMsgActions(el, text) {
  const a=el.querySelector('.msg-actions'); if (!a) return;
  const enc=encodeURIComponent(text);
  a.innerHTML=`
    <button class="mact" onclick="navigator.clipboard.writeText(decodeURIComponent('${enc}')).then(()=>toast('Copied!','success'))">📋 Copy</button>
    <button class="mact" onclick="followUp('Explain this more simply with a real-life example')">💡 Simpler</button>
    <button class="mact" onclick="followUp('Give me a similar practice problem on this topic')">📝 Practice</button>
    <button class="mact" onclick="followUp('Explain this in Hindi with examples')">🇮🇳 Hindi</button>
    <button class="mact" onclick="regenLast()">🔄 Retry</button>`;
}

window.followUp=p=>{dom.msgInput.value=p;onInputChange();doSend();};
window.regenLast=()=>{
  while(S.messages.length&&S.messages.at(-1).role==='assistant') S.messages.pop();
  dom.msgList.innerHTML='';
  S.messages.forEach(m=>{ if(m.role==='user') renderUserMsg(m); else { const r=createAssistantMsg(); r.contentEl.innerHTML=renderMD(m.content); addMsgActions(r.el,m.content); } });
  streamFromBackend();
};
window.openSettings=openSettings;

// ── MARKDOWN + KATEX ─────────────────────────────────────────────────
function renderMD(text) {
  if (!text) return '';
  const CB=[], IC=[], MB=[], IM=[];
  let h=text
    .replace(/\$\$([\s\S]*?)\$\$/g,(_,m)=>{MB.push(m);return`\x00MB${MB.length-1}\x00`;})
    .replace(/\\\[([\s\S]*?)\\\]/g,(_,m)=>{MB.push(m);return`\x00MB${MB.length-1}\x00`;})
    .replace(/```(\w*)\n?([\s\S]*?)```/g,(_,lang,code)=>{CB.push({lang:lang||'text',code:code.trim()});return`\x00CB${CB.length-1}\x00`;})
    .replace(/\$([^$\n]{1,200})\$/g,(_,m)=>{IM.push(m);return`\x00IM${IM.length-1}\x00`;})
    .replace(/`([^`\n]+)`/g,(_,c)=>{IC.push(c);return`\x00IC${IC.length-1}\x00`;});
  h=h.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  h=h.replace(/^#### (.+)$/gm,'<h4>$1</h4>').replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>');
  h=h.replace(/^✅\s*\*?\*?Final Answer[:\s*]+\*?\*?(.+)$/gim,(_,a)=>`<div class="answer-box"><div class="ab-lbl">✅ Final Answer</div><div>${a}</div></div>`);
  h=h.replace(/^(?:---|\*\*\*|___)$/gm,'<hr>');
  h=h.replace(/^&gt; (.+)$/gm,'<blockquote>$1</blockquote>');
  h=h.replace(/^\|(.+)\|\n\|[-:| ]+\|\n((?:\|.+\|\n?)+)/gm,(_,hdr,rows)=>{
    const ths=hdr.split('|').map(c=>c.trim()).filter(Boolean).map(c=>`<th>${c}</th>`).join('');
    const trs=rows.trim().split('\n').map(r=>`<tr>${r.split('|').map(c=>c.trim()).filter(Boolean).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
    return `<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  });
  h=h.replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>').replace(/__(.+?)__/g,'<strong>$1</strong>').replace(/_([^_\n]+)_/g,'<em>$1</em>').replace(/~~(.+?)~~/g,'<del>$1</del>');
  h=h.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  h=h.replace(/((?:^[ \t]*[-*+] .+\n?)+)/gm,m=>`<ul>${m.trim().split('\n').map(l=>`<li>${l.replace(/^[ \t]*[-*+] /,'').trim()}</li>`).join('')}</ul>`);
  h=h.replace(/((?:^[ \t]*\d+\. .+\n?)+)/gm,m=>`<ol>${m.trim().split('\n').map(l=>`<li>${l.replace(/^[ \t]*\d+\. /,'').trim()}</li>`).join('')}</ol>`);
  h=h.split(/\n{2,}/).map(b=>{b=b.trim();if(!b)return'';if(/^<(h[1-6]|ul|ol|blockquote|hr|table|div|\x00)/.test(b))return b;return`<p>${b.replace(/\n/g,'<br>')}</p>`;}).join('\n');
  h=h.replace(/\x00IC(\d+)\x00/g,(_,i)=>`<code>${esc(IC[+i])}</code>`);
  h=h.replace(/\x00IM(\d+)\x00/g,(_,i)=>{
    if(!S.latex||typeof katex==='undefined') return`$${esc(IM[+i])}$`;
    try{return katex.renderToString(IM[+i],{throwOnError:false,displayMode:false});}catch{return`<code>${esc(IM[+i])}</code>`;}
  });
  h=h.replace(/\x00MB(\d+)\x00/g,(_,i)=>{
    if(!S.latex||typeof katex==='undefined') return`<pre>$$${MB[+i]}$$</pre>`;
    try{return`<div class="katex-display">${katex.renderToString(MB[+i],{throwOnError:false,displayMode:true})}</div>`;}catch{return`<pre>$$${esc(MB[+i])}$$</pre>`;}
  });
  h=h.replace(/\x00CB(\d+)\x00/g,(_,i)=>{
    const{lang,code}=CB[+i];
    return`<div class="code-wrap"><div class="code-head"><span>${esc(lang)}</span><button class="copy-code-btn" onclick="cpCode(this)">Copy</button></div><pre><code>${code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code></pre></div>`;
  });
  return h;
}
window.cpCode=btn=>{const c=btn.closest('.code-wrap')?.querySelector('code');if(!c)return;navigator.clipboard.writeText(c.textContent).then(()=>{btn.textContent='Copied!';btn.classList.add('copied');setTimeout(()=>{btn.textContent='Copy';btn.classList.remove('copied');},1800);});};

// ── CONVERSATIONS ─────────────────────────────────────────────────────
function createConv(){const c={id:uid(),title:'New Conversation',messages:[],model:S.label,createdAt:Date.now()};S.convs.unshift(c);S.activeId=c.id;S.messages=[];persistConvs();}
function newChat(){
  S.activeId=null;S.messages=[];S.files=[];renderFilePreview();dom.msgList.innerHTML='';
  dom.welcome.classList.remove('hidden');dom.messages.classList.add('hidden');
  dom.visionAlert.classList.add('hidden');dom.msgInput.value='';dom.msgInput.style.height='auto';
  dom.sendBtn.disabled=true;showPage('chat');renderSidebar();
  if(window.innerWidth<=700)dom.sidebar.classList.remove('mobile-open');dom.msgInput.focus();
}
function loadConv(id){
  if(S.streaming)return;const conv=S.convs.find(c=>c.id===id);if(!conv)return;
  S.activeId=id;S.messages=conv.messages||[];dom.msgList.innerHTML='';
  dom.welcome.classList.add('hidden');dom.messages.classList.remove('hidden');
  showPage('chat');S.messages.forEach(m=>{if(m.role==='user')renderUserMsg(m);else{const r=createAssistantMsg();r.contentEl.innerHTML=renderMD(m.content);addMsgActions(r.el,m.content);}});
  scrollBottom();renderSidebar();if(window.innerWidth<=700)dom.sidebar.classList.remove('mobile-open');
}
function delConv(id,e){
  e.stopPropagation();S.convs=S.convs.filter(c=>c.id!==id);
  if(S.activeId===id)newChat();else{persistConvs();renderSidebar();}
}
function saveConv(){const c=S.convs.find(c=>c.id===S.activeId);if(c)c.messages=[...S.messages];persistConvs();}
function persistConvs(){localStorage.setItem('iqn_convs',JSON.stringify(S.convs.slice(0,60)));}
function renderSidebar(q=''){
  const list=q?S.convs.filter(c=>c.title.toLowerCase().includes(q.toLowerCase())):S.convs;
  if(!list.length){dom.convList.innerHTML=`<div class="conv-empty">${q?'No results':'No chats yet'}</div>`;return;}
  dom.convList.innerHTML=list.slice(0,50).map(c=>`
    <div class="conv-item${c.id===S.activeId?' active':''}" onclick="loadConv('${c.id}')">
      <div class="conv-dot"></div>
      <div class="conv-body">
        <div class="conv-title">${esc(c.title)}</div>
        <div class="conv-meta">${relTime(c.createdAt)} · ${c.messages?.length||0} msgs</div>
      </div>
      <button class="conv-del" onclick="delConv('${c.id}',event)">✕</button>
    </div>`).join('');
}
window.loadConv=loadConv; window.delConv=delConv; window.toast=toast;

function showPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  $(`page-${page}`)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
}
function setMode(mode){S.mode=mode;dom.pillStudent.classList.toggle('active',mode==='student');dom.pillTeacher.classList.toggle('active',mode==='teacher');updateCtxStatus();}
function updateCtxStatus(){dom.ctxStatus.innerHTML=`Mode: <strong>${S.mode==='teacher'?'Teacher 👨‍🏫':'Student 🎒'}</strong> · Class: <strong>${S.cls}</strong> · Subject: <strong>${S.subject}</strong> · <strong>${S.label}</strong>${S.vision?' <span style="color:var(--green)">✓ Vision</span>':''}`;}
function applyModelUI(){dom.modelLbl.textContent=S.label;dom.modelDot.style.background=S.color;document.querySelectorAll('.mdo').forEach(el=>el.classList.toggle('active',el.dataset.model===S.model));}

function updateJeeNeetStarters(){
  const cls=S.cls;if(cls!=='jee'&&cls!=='neet')return;
  const grid=$('starters-grid');if(!grid)return;
  const jee=[['⚛️','A ball thrown at 20 m/s up. Using $v^2=u^2-2gh$, find max height & time of flight.'],['∫','Integrate by parts: $\\int x e^x dx$. Show all steps.'],['🧪','Hybridization of $SF_6$? Shape and bond angles?'],['⚡','Derive $E$ due to infinite line charge using Gauss\'s law.']];
  const neet=[['🧬','Explain enzyme action & Michaelis-Menten kinetics with $K_m$ and $V_{max}$.'],['🫀','Describe human heart structure with cardiac cycle diagram.'],['🌿','Write all 10 steps of glycolysis with ATP yield at each step.'],['🔬','What is crossing over? Significance in genetics with examples.']];
  const starters=cls==='jee'?jee:neet;
  grid.innerHTML=starters.map(([icon,p])=>`<button class="starter" data-p="${esc(p)}"><span>${icon}</span>${p.replace(/\$[^$]*\$/g,'[formula]').slice(0,55)}...</button>`).join('');
  grid.querySelectorAll('.starter').forEach(btn=>btn.addEventListener('click',()=>{dom.msgInput.value=btn.dataset.p;onInputChange();doSend();}));
}

// ── VOICE ─────────────────────────────────────────────────────────────
function toggleVoice(){
  if(!('webkitSpeechRecognition'in window||'SpeechRecognition'in window)){toast('Voice needs Chrome browser','warn');return;}
  if(S.recording){S.recognition?.stop();return;}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  S.recognition=new SR();S.recognition.lang='hi-IN';S.recognition.interimResults=false;
  S.recognition.onresult=e=>{const t=e.results[0][0].transcript;dom.msgInput.value+=(dom.msgInput.value?' ':'')+t;onInputChange();};
  const end=()=>{S.recording=false;dom.voiceBtn.classList.remove('recording');};
  S.recognition.onerror=end;S.recognition.onend=end;
  S.recognition.start();S.recording=true;dom.voiceBtn.classList.add('recording');toast('🎙️ Listening (Hindi/English)...','');
}

// ── QUIZ ──────────────────────────────────────────────────────────────
async function generateQuiz(){
  dom.genQuizBtn.disabled=true;dom.genQuizBtn.textContent='⏳ Generating...';
  try {
    const res=await fetch('/api/ai/quiz',{method:'POST',headers:authHeaders(),body:JSON.stringify({cls:$('q-class').value,subject:$('q-subj').value,topic:$('q-topic').value.trim()||$('q-subj').value,difficulty:$('q-diff').value,count:$('q-count').value,language:$('q-lang').value})});
    const data=await res.json();
    if(!data.success) throw new Error(data.message||'Quiz generation failed');
    const qs=data.questions;
    if(!Array.isArray(qs)||!qs.length) throw new Error('No questions received');
    S.quizQs=qs;S.quizIdx=0;S.quizRight=0;S.quizWrong=0;
    dom.qpcTitle.textContent=`Class ${$('q-class').value} ${$('q-subj').value} — ${$('q-topic').value||$('q-subj').value}`;
    dom.scTotal.textContent=qs.length;dom.scCorrect.textContent='0';dom.scWrong.textContent='0';
    dom.quizArea.classList.remove('hidden');dom.quizResult.classList.add('hidden');
    $('quiz-prog-card').style.display='block';dom.progFill.style.width='0%';
    renderQuizQ();toast(`${qs.length} questions ready! 🎉`,'success');
  } catch(err){toast('Failed: '+err.message,'error');}
  dom.genQuizBtn.disabled=false;dom.genQuizBtn.textContent='✨ Generate AI Quiz';
}

function renderQuizQ(){
  const q=S.quizQs[S.quizIdx];if(!q)return;
  const letters=['A','B','C','D'];
  dom.quizQPanel.innerHTML=`
    <div class="qq-num">Question ${S.quizIdx+1} of ${S.quizQs.length}</div>
    <div class="qq-text">${renderMD(q.q)}</div>
    <div class="qq-opts">${q.opts.map((o,i)=>`<div class="qq-opt" data-i="${i}" onclick="answerQ(${i})"><div class="qq-letter">${letters[i]}</div><span>${renderMD(o)}</span></div>`).join('')}</div>`;
}

window.answerQ=function(chosen){
  const q=S.quizQs[S.quizIdx];
  const opts=dom.quizQPanel.querySelectorAll('.qq-opt');
  opts.forEach(o=>o.classList.add('answered'));opts[q.ans].classList.add('reveal');
  if(chosen===q.ans){opts[chosen].classList.add('correct');S.quizRight++;dom.scCorrect.textContent=S.quizRight;}
  else{opts[chosen].classList.add('wrong');S.quizWrong++;dom.scWrong.textContent=S.quizWrong;}
  const exp=document.createElement('div');exp.className='qq-exp';
  exp.innerHTML=`${chosen===q.ans?'✅ <strong>Correct!</strong>':'❌ <strong>Incorrect.</strong>'} ${renderMD(q.exp)}`;
  dom.quizQPanel.appendChild(exp);
  const btn=document.createElement('button');btn.className='qq-next-btn';
  const isLast=S.quizIdx===S.quizQs.length-1;
  btn.textContent=isLast?'📊 View Results':'Next Question →';
  btn.onclick=isLast?showQuizResult:()=>{S.quizIdx++;dom.progFill.style.width=(S.quizIdx/S.quizQs.length*100)+'%';renderQuizQ();};
  dom.quizQPanel.appendChild(btn);
};

function showQuizResult(){
  const total=S.quizQs.length,pct=Math.round(S.quizRight/total*100);
  const emoji=pct>=80?'🏆':pct>=60?'😊':pct>=40?'📚':'💪';
  const msg=pct>=80?'Excellent! Bahut achha kiya! 🌟':pct>=60?'Good work! Keep practicing!':pct>=40?'Keep going — you\'re improving!':'Don\'t give up — practice makes perfect!';
  dom.progFill.style.width='100%';$('quiz-prog-card').style.display='none';dom.quizResult.classList.remove('hidden');
  dom.quizResult.innerHTML=`<div class="qr-emoji">${emoji}</div><div class="qr-title">Quiz Complete!</div><div class="qr-sub">${msg}</div><div class="qr-circle"><div class="qr-pct">${pct}%</div><div class="qr-pct-l">Score</div></div><div class="qr-stats"><div class="qr-stat c"><div class="n">${S.quizRight}</div><div class="l">Correct ✅</div></div><div class="qr-stat w"><div class="n">${S.quizWrong}</div><div class="l">Wrong ❌</div></div><div class="qr-stat t"><div class="n">${total}</div><div class="l">Total</div></div></div><button class="qr-btn primary" onclick="retryQuiz()">🔄 Try Again</button><button class="qr-btn secondary" onclick="discussQuiz(${pct})">💬 Get AI Help</button>`;
}
window.retryQuiz=()=>{S.quizIdx=0;S.quizRight=0;S.quizWrong=0;dom.scCorrect.textContent='0';dom.scWrong.textContent='0';dom.quizResult.classList.add('hidden');$('quiz-prog-card').style.display='block';dom.progFill.style.width='0%';renderQuizQ();};
window.discussQuiz=pct=>{dom.msgInput.value=`I scored ${pct}% in ${$('q-subj').value} quiz on "${$('q-topic').value||$('q-subj').value}" (${S.quizRight}/${S.quizQs.length}). Help me understand my weak areas.`;onInputChange();showPage('chat');newChat();setTimeout(doSend,300);};

// ── TEACHER TOOLS ─────────────────────────────────────────────────────
const TOOL_CONFIGS={
  'question-paper':{title:'📋 Question Paper Generator',fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12','JEE','NEET']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Mathematics'},{id:'time',label:'Duration',type:'select',opts:['1 hour','2 hours','3 hours']},{id:'marks',label:'Total Marks',type:'select',opts:['20','30','40','50','80','100']},{id:'topics',label:'Topics',type:'text',ph:'e.g. Algebra, Geometry'},{id:'board',label:'Board',type:'select',opts:['CBSE','ICSE','State Board']}]},
  'lesson-plan':    {title:'📝 Lesson Plan Creator',       fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Physics'},{id:'topic',label:'Topic',type:'text',ph:'e.g. Light - Reflection'},{id:'duration',label:'Duration',type:'select',opts:['30 min','45 min','60 min','90 min']}]},
  'notes':          {title:'📒 Revision Notes Maker',      fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12','JEE','NEET']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Chemistry'},{id:'chapter',label:'Chapter',type:'text',ph:'e.g. Chemical Bonding'},{id:'type',label:'Note Type',type:'select',opts:['Quick Revision','Detailed Notes','Exam-Focused']}]},
  'assignment':     {title:'✏️ Assignment Generator',      fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Mathematics'},{id:'topic',label:'Topic',type:'text',ph:'e.g. Polynomials'},{id:'count',label:'Questions',type:'select',opts:['5','10','15','20']}]},
  'mcq-bank':       {title:'🗂️ MCQ Bank Builder',          fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12','JEE','NEET']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Biology'},{id:'topic',label:'Topic',type:'text',ph:'e.g. Cell Biology'},{id:'count',label:'Questions',type:'select',opts:['20','30','40','50']}]},
  'concept-summary':{title:'🗺️ Concept Summary',           fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12','JEE','NEET']},{id:'subject',label:'Subject',type:'text',ph:'e.g. Physics'},{id:'chapter',label:'Chapter',type:'text',ph:'e.g. Electricity'}]},
  'rubric':         {title:'📊 Grading Rubric',            fields:[{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12']},{id:'task',label:'Task Type',type:'text',ph:'e.g. Science Project'},{id:'marks',label:'Total Marks',type:'select',opts:['10','20','25','50','100']}]},
  'parent-report':  {title:'📨 Parent Report Writer',      fields:[{id:'name',label:'Student Name',type:'text',ph:'e.g. Rahul Sharma'},{id:'cls',label:'Class',type:'select',opts:['6','7','8','9','10','11','12']},{id:'performance',label:'Performance',type:'select',opts:['Excellent','Good','Average','Needs Improvement']},{id:'notes',label:'Teacher Notes',type:'text',ph:'Any specific observations...'}]},
};

function openToolModal(toolId){
  const cfg=TOOL_CONFIGS[toolId];if(!cfg)return;
  dom.toolModalTitle.textContent=cfg.title;
  dom.toolModalBody.innerHTML=`<div class="tm-grid">${cfg.fields.map(f=>`<div class="tm-field"><label>${f.label}</label>${f.type==='select'?`<select id="tf-${f.id}">${f.opts.map(o=>`<option>${o}</option>`).join('')}</select>`:`<input type="text" id="tf-${f.id}" placeholder="${f.ph||''}"/>`}</div>`).join('')}</div><button class="tm-run-btn" onclick="runTool('${toolId}')">✨ Generate with AI</button>`;
  dom.toolModal.classList.remove('hidden');
}

window.runTool=async function(toolId){
  const cfg=TOOL_CONFIGS[toolId];if(!cfg)return;
  const values={};cfg.fields.forEach(f=>{values[f.id]=$(`tf-${f.id}`)?.value||'';});
  dom.toolModal.classList.add('hidden');dom.toolOutput.classList.remove('hidden');
  dom.toTitle.textContent=cfg.title;dom.toBody.textContent='';
  S.toolOutput='';S.toolTitle=cfg.title;dom.toolOutput.scrollIntoView({behavior:'smooth'});
  try {
    const res=await fetch('/api/ai/tool',{method:'POST',headers:authHeaders(),body:JSON.stringify({toolId,values})});
    if(!res.ok) throw new Error(`Server error ${res.status}`);
    const reader=res.body.getReader();const dec=new TextDecoder();let buf='';
    while(true){
      const{done,value}=await reader.read();if(done)break;
      buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();
      for(const line of lines){
        if(!line.startsWith('data: '))continue;const data=line.slice(6).trim();
        if(!data||data==='{}')continue;
        try{const ev=JSON.parse(data);if(ev.text){S.toolOutput+=ev.text;dom.toBody.textContent=S.toolOutput;}}catch{}
      }
    }
    toast('Content generated ✓','success');
  } catch(err){toast('Error: '+err.message,'error');}
};

// ── SETTINGS ─────────────────────────────────────────────────────────
function openSettings(){loadSettingsForm();dom.settingsModal.classList.remove('hidden');}
function loadSettingsForm(){
  ['anthropic','openai','google','deepseek','groq'].forEach(p=>{const el=$(`key-${p}`);if(el)el.value=S.keys[p]||'';});
  const dsp=$('default-sys-prompt');if(dsp)dsp.value=S.sysPrompt;
  const mt=$('max-tokens');if(mt)mt.value=S.maxTokens;
  const at=$('auto-title');if(at)at.checked=S.autoTitle;
  const lt=$('latex-toggle');if(lt)lt.checked=S.latex;
  document.querySelectorAll('.sopt[data-size]').forEach(b=>b.classList.toggle('active',+b.dataset.size===S.fontSize));
  document.querySelectorAll('.sopt[data-width]').forEach(b=>b.classList.toggle('active',+b.dataset.width===S.msgWidth));
}
function saveSettings(){
  ['anthropic','openai','google','deepseek','groq'].forEach(p=>{const el=$(`key-${p}`);if(el)S.keys[p]=el.value.trim();});
  localStorage.setItem('iqn_keys',JSON.stringify(S.keys));
  const dsp=$('default-sys-prompt');if(dsp&&dsp.value.trim())S.sysPrompt=dsp.value.trim();
  const mt=$('max-tokens');if(mt)S.maxTokens=+mt.value||4096;
  const at=$('auto-title');if(at)S.autoTitle=at.checked;
  const lt=$('latex-toggle');if(lt)S.latex=lt.checked;
  dom.settingsModal.classList.add('hidden');toast('Settings saved ✓','success');updateCtxStatus();
}
function clearAll(){if(!confirm('Delete ALL conversations? Cannot be undone.'))return;S.convs=[];persistConvs();newChat();dom.settingsModal.classList.add('hidden');toast('All conversations cleared','success');}

// ── EXPORT ───────────────────────────────────────────────────────────
function doExport(fmt){
  if(!S.activeId){toast('No active conversation','error');return;}
  const conv=S.convs.find(c=>c.id===S.activeId);if(!conv)return;
  let content,ext,mime;
  if(fmt==='json'){content=JSON.stringify(conv,null,2);ext='json';mime='application/json';}
  else if(fmt==='md'){content=`# ${conv.title}\n\n`+(conv.messages||[]).map(m=>`## ${m.role==='user'?'👤 You':'🤖 IQ Pathshala AI'}\n\n${m.content||m.display||''}\n`).join('\n---\n\n');ext='md';mime='text/markdown';}
  else{content=(conv.messages||[]).map(m=>`[${m.role.toUpperCase()}]\n${m.content||m.display||''}`).join('\n\n'+'─'.repeat(40)+'\n\n');ext='txt';mime='text/plain';}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=(conv.title||'chat').replace(/\W+/g,'_').slice(0,30)+'.'+ext;a.click();
  dom.exportModal.classList.add('hidden');toast(`Exported as .${ext} ✓`,'success');
}

// ── UTILS ────────────────────────────────────────────────────────────
function scrollBottom(){requestAnimationFrame(()=>{dom.messages.scrollTop=dom.messages.scrollHeight;});}
function toast(msg,type=''){const el=document.createElement('div');el.className='toast'+(type?' '+type:'');el.textContent=msg;$('toast-area').appendChild(el);setTimeout(()=>el.remove(),3200);}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function uid(){return Math.random().toString(36).slice(2)+Date.now().toString(36);}
function tstr(){return new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});}
function relTime(ts){if(!ts)return'';const d=Date.now()-ts;if(d<60000)return'just now';if(d<3600000)return Math.floor(d/60000)+'m ago';if(d<86400000)return Math.floor(d/3600000)+'h ago';return Math.floor(d/86400000)+'d ago';}

init();
