const features=[
["IN CODE","incode","Voice control","Right Shift push-to-talk with Faster-Whisper. English and Hinglish commands, normalized before execution."],
["IN CODE","incode","Tap-on-text","Say “tap on Gmail” — OCR finds the text on screen and clicks it. Multiple matches? QWINA asks which one: left side or right side."],
["IN CODE","incode","Universal app control","Open, focus, close, minimize and maximize apps, drives and folders — including apps found through universal Start lookup."],
["IN CODE","incode","Browser & media","Tabs, zoom to an exact percent, scrolling, search, YouTube toggle, Spotify search and playlists."],
["IN CODE","incode","Focus-based volume","Per-app volume for the app you are using, background audio ducking while listening and speaking, plus brightness."],
["IN CODE","incode","Writing mode","Dictate anywhere with transcript cleanup. Say “command mode” to switch back to commands."],
["IN CODE","incode","Chained commands","Multi-step commands in one breath, with early execution while you keep speaking."],
["IN CODE","incode","Grid mouse & keyboard","Numbered screen grid with pick/back/chain, pointer-relative selection, hotkey sequences by voice."],
["EXPANDING","expanding","Routines","Study Mode and saved routines exist; the builder and reliability work are still expanding."],
["IN CODE","incode","Everyday extras","Reminders, chat-list reading, screen reading, voice replies, snapshots and model switching."]];
document.getElementById('featureGrid').innerHTML=features.map(f=>`<article class="box"><span class="pill ${f[1]}">${f[0]}</span><h3>${f[2]}</h3><p>${f[3]}</p></article>`).join('');

const commands=[
["Spotify kholo","Open Spotify","DIRECT"],["tap on Gmail","Click the word Gmail on screen","OCR + VISION"],
["left side wala","The one on the left side","OCR · DISAMBIGUATION"],["awaz badhao","Turn the volume up","DIRECT"],
["zoom 125 percent","Zoom the page to 125%","DIRECT"],["study mode chalu karo","Start study mode","ROUTINE"],
["Discord kholo phir Spotify chalao","Open Discord, then play Spotify","CHAINED · DIRECT"],["writing mode","Start dictation mode","DIRECT"],
["band karo","Close it","DIRECT"]];
const out=document.getElementById('consoleOut');
document.getElementById('commandGrid').innerHTML=commands.map((c,i)=>`<button class="box cmdbox" data-i="${i}"><span class="tag">SAY THIS</span><span class="cmd">“${c[0]}”</span><span class="mean">${c[1]}</span></button>`).join('');
document.querySelectorAll('.cmdbox').forEach(b=>b.onclick=()=>{document.querySelectorAll('.cmdbox').forEach(x=>x.classList.remove('active'));b.classList.add('active');const c=commands[b.dataset.i];out.innerHTML=`“${c[0]}” — ${c[1]}<br><b>Route: ${c[2]}</b>`;});

const road=[["A","Reliability hardening","TESTING","testing","Click guards, OCR retry, safer routine saving, voice-tail preservation."],
["B","OCR + relative targeting","PLANNED","planned","Word-level OCR boxes and target-relative selection."],
["C","Voice continuity","PLANNED","planned","Keep the rest of an utterance after an early command runs."],
["D","UIA + action history","PLANNED","planned","Focused UI Automation and a searchable action log."],
["E","Hinglish experiment","PLANNED","planned","Compare transcription settings on repeatable Hinglish tests."],
["F","Workflow Studio","PLANNED","planned","Visual routine editor, themes and guided setup."]];
document.getElementById('roadGrid').innerHTML=road.map(r=>`<article class="box"><span class="pill ${r[3]}">PHASE ${r[0]} · ${r[2]}</span><h3>${r[1]}</h3><p>${r[4]}</p></article>`).join('');
