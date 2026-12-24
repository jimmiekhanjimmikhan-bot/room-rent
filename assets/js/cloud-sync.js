// Cloud account + cross-device Room Studio sync.
// Uses the existing project config already used by the site's admin foundation.
// Firestore must be enabled and its rules deployed before cloud sync can succeed.
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const config={apiKey:"AIzaSyBvYhSPNW8wS4bOsUoRw6BzWbffgsVyeo",authDomain:"nexora-79c9e.firebaseapp.com",databaseURL:"https://nexora-79c9e-default-rtdb.firebaseio.com/",projectId:"nexora-79c9e",storageBucket:"nexora-79c9e.firebasestorage.app",messagingSenderId:"683771727471",appId:"1:683771727471:web:e6ee1b8d1ad98b2228c79a"};
const app=getApps().find(a=>a.name==="rrt-cloud-accounts")||initializeApp(config,"rrt-cloud-accounts");
const auth=getAuth(app),db=getFirestore(app),provider=new GoogleAuthProvider(),KEY="rrt_studio_v1";
const $=s=>document.querySelector(s);
const panel=document.createElement("section");panel.className="studio-panel";panel.style.cssText="margin:24px 0;padding:22px;border:1px solid var(--line);border-radius:16px;background:var(--paper)";
panel.innerHTML='<p class="eyebrow">Cloud workspace</p><h2 style="margin:4px 0">Your plans, on every device.</h2><p class="studio-note">Sign in to back up your Room Studio plan to your account. Your existing local plan remains available in this browser.</p><div id="rrt-account-status" role="status" style="margin:12px 0">Checking account…</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><button class="studio-btn" id="rrt-google">Continue with Google</button><button class="studio-btn secondary" id="rrt-email-toggle">Email sign in / create account</button><button class="studio-btn secondary" id="rrt-sync" disabled>Save to cloud</button><button class="studio-btn secondary" id="rrt-restore" disabled>Restore cloud plan</button><button class="studio-btn secondary" id="rrt-signout" hidden>Sign out</button></div><form id="rrt-email-form" hidden style="display:grid;gap:9px;max-width:420px"><input id="rrt-email" type="email" placeholder="Email address" autocomplete="email" required style="padding:12px;border:1px solid var(--line);border-radius:9px"><input id="rrt-password" type="password" placeholder="Password (6+ characters)" minlength="6" autocomplete="current-password" required style="padding:12px;border:1px solid var(--line);border-radius:9px"><div style="display:flex;gap:8px"><button class="studio-btn" type="submit">Sign in</button><button class="studio-btn secondary" id="rrt-create" type="button">Create account</button></div></form><p id="rrt-cloud-message" class="studio-note" aria-live="polite"></p>';
const main=document.querySelector("main");if(main)main.insertBefore(panel,main.children[2]||null);
let currentUser=null,cloudPlan=null;
const status=$("#rrt-account-status"),message=$("#rrt-cloud-message"),sync=$("#rrt-sync");
function say(t){message.textContent=t}
function getPlan(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch{return {}}}
async function saveCloud(){if(!currentUser)throw new Error("Sign in first.");await setDoc(doc(db,"users",currentUser.uid,"projects","room-studio"),{title:"Room Studio plan",data:getPlan(),updatedAt:serverTimestamp()},{merge:true});say("Cloud sync complete. Your Room Studio plan is saved to your account.");}
async function loadCloud(){if(!currentUser)return;const snap=await getDoc(doc(db,"users",currentUser.uid,"projects","room-studio"));cloudPlan=snap.exists()?snap.data().data:null;$("#rrt-restore").disabled=!cloudPlan;if(cloudPlan)say("A saved cloud plan is available. Choose Restore cloud plan to load it on this device.");}
onAuthStateChanged(auth,async user=>{currentUser=user;status.textContent=user?"Signed in as "+user.email+" · Cloud account connected":"Not signed in · Your plan is currently stored on this device";sync.disabled=!user;$("#rrt-restore").disabled=true;$("#rrt-signout").hidden=!user;if(user){try{await loadCloud()}catch(e){say("Account connected, but Firestore is not ready: "+e.message)}}});
$("#rrt-google").onclick=async()=>{try{await signInWithPopup(auth,provider)}catch(e){say("Google sign-in unavailable: "+e.message)}};
$("#rrt-email-toggle").onclick=()=>{$("#rrt-email-form").hidden=!$("#rrt-email-form").hidden};
$("#rrt-email-form").onsubmit=async e=>{e.preventDefault();try{await signInWithEmailAndPassword(auth,$("#rrt-email").value.trim(),$("#rrt-password").value)}catch(err){say("Sign-in failed: "+err.message)}};
$("#rrt-create").onclick=async()=>{try{await createUserWithEmailAndPassword(auth,$("#rrt-email").value.trim(),$("#rrt-password").value)}catch(e){say("Account creation failed: "+e.message)}};
sync.onclick=async()=>{try{await saveCloud();await loadCloud()}catch(e){say("Cloud save failed: "+e.message+". Check Firestore is enabled and rules allow each signed-in user to access only their own users/{uid}/projects data.")}};
$("#rrt-restore").onclick=()=>{if(!cloudPlan)return;localStorage.setItem(KEY,JSON.stringify(cloudPlan));say("Cloud plan restored to this device. Reloading Room Studio…");location.reload()};
$("#rrt-signout").onclick=()=>signOut(auth);
window.RRTCloud={save:saveCloud,get user(){return currentUser}};
