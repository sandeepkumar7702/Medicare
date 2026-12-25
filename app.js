const $ = id => document.getElementById(id);
let medicines = JSON.parse(localStorage.getItem("mc_medicines") || "[]");
let reports = JSON.parse(localStorage.getItem("mc_reports") || "[]");
const save = () => { localStorage.setItem("mc_medicines", JSON.stringify(medicines)); localStorage.setItem("mc_reports", JSON.stringify(reports)); };
function showPage(name){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  $(name+"Page").classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  $("pageTitle").textContent={dashboard:"Dashboard",tracker:"Expiry Tracker",reports:"Medical Reports",analyzer:"AI Health Guide"}[name];
  render();
}
function enterApp(email){$("loginView").classList.add("hidden");$("appView").classList.remove("hidden");$("userEmail").textContent=email;showPage("dashboard");}
$("loginForm").addEventListener("submit",e=>{e.preventDefault();enterApp($("email").value);});
$("logoutBtn").addEventListener("click",()=>{$("appView").classList.add("hidden");$("loginView").classList.remove("hidden");});
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
const dateOnly = d => new Date(d+"T00:00:00");
function medicineStatus(date){const days=Math.ceil((dateOnly(date)-dateOnly(new Date().toISOString().slice(0,10)))/86400000);return days<0?["Expired","expired"]:days<=30?["Expires soon","warn"]:["In date",""];}
function medicineMarkup(m){const [label,cls]=medicineStatus(m.expiry);return `<div class="medicine-row"><div><div class="item-title">${escapeHtml(m.name)}</div><div class="item-sub">${escapeHtml(m.qty)} · Expires ${m.expiry}${m.notes?" · "+escapeHtml(m.notes):""}</div></div><span class="status ${cls}">${label}</span><button class="delete" data-del-med="${m.id}">Remove</button></div>`;}
function render(){
  $("totalCount").textContent=medicines.length;
  $("soonCount").textContent=medicines.filter(m=>["warn","expired"].includes(medicineStatus(m.expiry)[1])).length;
  $("reportCount").textContent=reports.length;
  $("medicineList").innerHTML=medicines.length?medicines.map(medicineMarkup).join(""):"No medicines saved yet.";
  $("dashboardList").innerHTML=medicines.length?medicines.slice(0,4).map(medicineMarkup).join(""):"No medicines added yet. Add one in Expiry Tracker.";
  $("reportList").innerHTML=reports.length?reports.map(r=>`<div class="report-row"><div><div class="item-title">${escapeHtml(r.name)}</div><div class="item-sub">${r.date}${r.notes?" · "+escapeHtml(r.notes):""}${r.file?" · File selected: "+escapeHtml(r.file):""}</div></div><button class="delete" data-del-report="${r.id}">Remove</button></div>`).join(""):"No reports saved yet.";
  document.querySelectorAll("[data-del-med]").forEach(b=>b.onclick=()=>{medicines=medicines.filter(m=>m.id!==b.dataset.delMed);save();render();});
  document.querySelectorAll("[data-del-report]").forEach(b=>b.onclick=()=>{reports=reports.filter(r=>r.id!==b.dataset.delReport);save();render();});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("medicineForm").addEventListener("submit",e=>{e.preventDefault();medicines.unshift({id:crypto.randomUUID(),name:$("medName").value.trim(),qty:$("medQty").value.trim(),expiry:$("medExpiry").value,notes:$("medNotes").value.trim()});save();e.target.reset();render();});
$("reportForm").addEventListener("submit",e=>{e.preventDefault();const f=$("reportFile").files[0];reports.unshift({id:crypto.randomUUID(),name:$("reportName").value.trim(),date:$("reportDate").value,notes:$("reportNotes").value.trim(),file:f?f.name:""});save();e.target.reset();render();});
$("analyzeBtn").addEventListener("click",()=>{
 const s=$("symptoms").value.toLowerCase().trim(), out=$("analysisResult");
 if(!s){out.classList.remove("hidden");out.innerHTML="<h4>Please describe your symptoms</h4><p>Enter a few words about how you feel.</p>";return;}
 let advice=[];
 if(/fever|temperature|hot|chills/.test(s)) advice.push("If possible, check and note your temperature. Rest, drink fluids, and tell a parent or guardian.");
 if(/cough|throat|cold|sneeze/.test(s)) advice.push("Rest and drink fluids. A clinician or pharmacist can help decide whether you need an assessment.");
 if(/pain|headache|stomach|vomit|diarrhea/.test(s)) advice.push("Tell a parent or guardian about the pain and when it started. Seek medical advice if it persists or worsens.");
 if(/breath|breathing|chest pain|faint|confus|seizure|blue lips/.test(s)) advice.push("Get urgent medical help now. Tell an adult immediately and contact local emergency services.");
 if(!advice.length) advice.push("I can't identify the cause from a short description. Tell a parent or guardian and contact a qualified healthcare professional for advice.");
 out.classList.remove("hidden");
 out.innerHTML="<h4>General health guidance</h4><ul>"+advice.map(x=>"<li>"+escapeHtml(x)+"</li>").join("")+"</ul><p><b>Medicine safety:</b> I cannot recommend a specific medicine or dose. Do not self-medicate; ask a qualified doctor or pharmacist, especially if you are under 18.</p><p><b>Important:</b> If symptoms are severe, rapidly worsening, or worrying, seek medical care promptly.</p>";
});
render();
