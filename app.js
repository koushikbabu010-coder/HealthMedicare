// Fictional demonstration data. All changes live in this page's memory.
const readings = {
  sleep: {label:"Sleep duration", unit:"h", max:12, values:[7,6.5,8,7.5,6,7,8]},
  activity: {label:"Daily activity", unit:"min", max:60, values:[20,30,25,35,20,40,30]},
  water: {label:"Water logged", unit:"cups", max:12, values:[5,6,6,7,5,7,8]}
};
const knowledge = [
  {terms:"sleep rest bedtime tired fatigue routine insomnia", title:"Sleep routines", text:"A consistent sleep and wake schedule can support sleep habits. If sleep problems persist or affect daily life, discuss them with a healthcare professional."},
  {terms:"water hydration hydrate drink fluids thirsty", title:"Hydration", text:"Fluid needs vary with activity, weather and health conditions. Follow any fluid limits given by your clinician. Ask a professional if you have concerns about hydration."},
  {terms:"activity exercise walking movement fitness", title:"Daily movement", text:"Enjoyable movement can be part of a healthy routine. Start at a comfortable level and ask your care team what is suitable if you have health concerns."},
  {terms:"appointment visit doctor prepare clinician questions", title:"Preparing for a visit", text:"Write down your questions, relevant symptoms and a list of medicines or supplements to discuss with your healthcare professional."},
  {terms:"medicine medication prescription reminder dose", title:"Medication reminders", text:"Use the schedule provided by your prescriber or pharmacist. Ask them about missed doses or side effects. This demo cannot advise on dosing."},
  {terms:"privacy data information personal", title:"Health information privacy", text:"Avoid sharing identifying health information in this demo. Its sample changes last only until the page is refreshed."}
];
let reminders = [
  {name:"Follow-up appointment", time:"Tomorrow 10:30", done:false},
  {name:"Medication reminder (sample)", time:"Today 18:00", done:false}
];
let reviewed = false;
const content = document.getElementById("content");
const average = values => values.reduce((a,b)=>a+b,0)/values.length;
const head = (title,sub) => `<div class="pagehead"><div class="eyebrow">MEDIMIND WORKSPACE</div><h1>${title}</h1><p class="muted">${sub}</p></div>`;
function overview(){
  content.innerHTML = `<section class="hero"><div class="eyebrow">PATIENT OVERVIEW · SAMPLE PROFILE</div><h1>Welcome to MediMind</h1><p>Your health information, everyday habits and upcoming reminders in one accessible workspace.</p></section>
  <div class="eyebrow section">SEVEN-DAY SNAPSHOT</div>
  <div class="grid">${Object.values(readings).map(r=>`<article class="card"><div class="muted">${r.label} average</div><div class="metric">${average(r.values).toFixed(1)} <span style="font-size:16px">${r.unit}</span></div><p class="muted">Fictional daily logs</p></article>`).join("")}</div>
  <div class="grid two"><article class="card"><span class="tag">ASSISTANCE</span><h2>Ask a health question</h2><p class="muted">Explore reviewed sample information on everyday health topics.</p><button class="action" data-go="assistant">Open assistant</button></article>
  <article class="card"><span class="tag">HUMAN OVERSIGHT</span><h2>Care review</h2><p class="muted">Review the sample summary with a simulated clinician workflow.</p><button class="action" data-go="review">Open review</button></article></div>
  <div class="notice">This is a demonstration with fictional data. Consult a qualified health professional for personal medical advice.</div>`;
}
function assistant(){
  content.innerHTML=head("Health assistant","Search a small local collection of educational information.")+
  `<article class="card"><label for="question">Your question</label><input id="question" maxlength="300" placeholder="How can I prepare for a doctor visit?">
  <div class="chips"><button class="chip" data-question="How can I improve my sleep routine?">Sleep routine</button><button class="chip" data-question="What about hydration?">Hydration</button><button class="chip" data-question="How do I prepare for an appointment?">Appointments</button></div>
  <button class="action" id="ask">Find information</button><div id="response" aria-live="polite"></div></article>
  <div class="notice">The assistant retrieves sample educational entries. It cannot diagnose conditions, recommend treatment or handle emergencies. For urgent concerns, contact local emergency services.</div>`;
  const input=document.getElementById("question");
  const ask=()=>{
    const words=input.value.toLowerCase().match(/[a-z]+/g)||[];
    const ranked=knowledge.map(k=>({k,score:words.filter(w=>k.terms.split(" ").includes(w)).length})).sort((a,b)=>b.score-a.score);
    const out=document.getElementById("response");
    out.className="answer";
    out.textContent=ranked[0].score ? ranked[0].k.title+"\n\n"+ranked[0].k.text+"\n\nSource: MediMind sample knowledge library." : "No matching topic found. Try sleep, hydration, activity, appointments or medication reminders. For personal questions, speak with your care team.";
  };
  document.getElementById("ask").onclick=ask;
  input.onkeydown=e=>{if(e.key==="Enter") ask()};
  document.querySelectorAll("[data-question]").forEach(b=>b.onclick=()=>{input.value=b.dataset.question;ask()});
}
function insights(){
  content.innerHTML=head("Data insights","Explore seven fictional daily observations.")+
  `<article class="card"><label for="measure">Measure</label><select id="measure">${Object.entries(readings).map(([k,r])=>`<option value="${k}">${r.label}</option>`).join("")}</select><div id="chart"></div></article>
  <div class="notice">Averages describe the sample logs only. A clinician should interpret health data in context.</div>`;
  const draw=()=>{
    const r=readings[document.getElementById("measure").value];
    document.getElementById("chart").innerHTML=`<div class="metric">${average(r.values).toFixed(1)} ${r.unit}</div><p class="muted">Seven-day mean · Range ${Math.min(...r.values)}–${Math.max(...r.values)} ${r.unit}</p>`+
    r.values.map((v,i)=>`<div class="barrow"><span>Day ${i+1}</span><div class="track"><div class="fill" style="width:${v/r.max*100}%"></div></div><span>${v} ${r.unit}</span></div>`).join("");
  };
  document.getElementById("measure").onchange=draw;draw();
}
function reminderPage(){
  content.innerHTML=head("Reminders","Manage sample appointment and medication reminders during this session.")+
  `<div class="grid two"><article class="card"><h2>Reminder list</h2><div id="list"></div></article>
  <article class="card"><h2>Add reminder</h2><form id="remform"><label for="rname">Label</label><input id="rname" required maxlength="70" placeholder="Sample appointment"><label for="rtime">Date and time</label><input id="rtime" required type="datetime-local"><button class="action">Add to session</button></form></article></div>
  <div class="notice">Reminders are displayed in this session only. This prototype does not send notifications or provide medication dosing advice.</div>`;
  const draw=()=>{
    const list=document.getElementById("list");list.replaceChildren();
    reminders.forEach((r,i)=>{
      const row=document.createElement("div");row.className="item";
      const title=document.createElement("h3");title.textContent=r.name;
      const time=document.createElement("p");time.className="muted";time.textContent=r.time+(r.done?" · Completed":"");
      const btn=document.createElement("button");btn.className="action secondary";btn.textContent=r.done?"Mark pending":"Mark complete";
      btn.onclick=()=>{reminders[i].done=!reminders[i].done;draw()};row.append(title,time,btn);list.append(row);
    });
  };
  document.getElementById("remform").onsubmit=e=>{
    e.preventDefault();
    reminders.push({name:document.getElementById("rname").value.trim()||"Sample reminder",time:document.getElementById("rtime").value.replace("T"," "),done:false});
    e.target.reset();draw();
  };draw();
}
function review(){
  content.innerHTML=head("Care review","Simulated clinician oversight for the fictional summary.")+
  `<article class="card"><span class="tag">REVIEW QUEUE</span><h2>Sample weekly summary</h2>
  ${Object.values(readings).map(r=>`<div class="item"><strong>${r.label}</strong><p class="muted">Mean ${average(r.values).toFixed(1)} ${r.unit} across seven days</p></div>`).join("")}
  <div class="notice">A qualified professional should review context and decide whether any follow-up is appropriate. This simulation cannot authorize clinical decisions.</div>
  <label for="ack"><input id="ack" type="checkbox" style="width:auto" ${reviewed?"checked":""}> I have reviewed this sample summary</label>
  <button class="action" id="mark">Save review status</button><p id="status" class="muted" aria-live="polite">${reviewed?"Sample review recorded for this session.":"Awaiting sample review."}</p></article>`;
  document.getElementById("mark").onclick=()=>{
    reviewed=document.getElementById("ack").checked;
    document.getElementById("status").textContent=reviewed?"Sample review recorded for this session.":"Awaiting sample review.";
  };
}
function wellness(){
  content.innerHTML=head("Wellness suggestions","Choose a focus to see general suggestions tailored to your selection.")+
  `<article class="card"><label for="focus">My focus</label><select id="focus"><option value="sleep">Sleep routine</option><option value="activity">Daily movement</option><option value="water">Hydration habits</option></select><div id="suggestions" aria-live="polite"></div></article>
  <div class="notice">These are general educational ideas. Follow advice from your care team for any personal health needs.</div>`;
  const suggestions={
    sleep:["Keep a consistent bedtime and wake time.","Try a calm wind-down routine before bed."],
    activity:["Choose an enjoyable, comfortable activity.","Plan a convenient time for movement during your day."],
    water:["Keep water available during daily activities.","Follow any fluid limits provided by your clinician."]
  };
  const draw=()=>{
    const key=document.getElementById("focus").value;
    document.getElementById("suggestions").innerHTML="<h2>Ideas for your focus</h2>"+suggestions[key].map(s=>`<div class="item">${s}</div>`).join("");
  };
  document.getElementById("focus").onchange=draw;draw();
}
const pages={overview,assistant,insights,wellness,reminders:reminderPage,review};
function navigate(page){
  if(!pages[page])return;
  document.querySelectorAll(".nav").forEach(b=>{b.classList.toggle("active",b.dataset.page===page);b.setAttribute("aria-current",b.dataset.page===page?"page":"false")});
  pages[page]();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-page],[data-go]");
  if(b)navigate(b.dataset.page||b.dataset.go);
});
navigate("overview");
