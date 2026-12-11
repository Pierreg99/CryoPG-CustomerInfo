"use strict";
const root=document.documentElement;
const controls=document.querySelectorAll("[data-language]");
function language(value){if(!["de","en"].includes(value))return;root.lang=value;root.dataset.language=value;controls.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===value)));}
controls.forEach(b=>b.addEventListener("click",()=>language(b.dataset.language)));
language("de");
const form=document.querySelector("#project-form");
if(window.CryoBrief)form.querySelector("button[type=submit]").disabled=false;
form.addEventListener("submit",event=>{event.preventDefault();if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form));const de=root.lang==="de";if(window.CryoBrief.progress(data)!==2){document.querySelector("#form-status").textContent=de?"Bitte Projektname und Anforderungen ausfüllen.":"Please complete the project name and requirements.";return;}const href=window.CryoBrief.mailto(data,root.lang);if(href.length>1800){document.querySelector("#form-status").textContent=de?"Der E-Mail-Entwurf ist zu lang für einen zuverlässigen Aufruf. Bitte kopieren oder laden Sie den Projektbrief herunter.":"The email draft is too long for reliable handoff. Please copy or download the project brief.";return;}document.querySelector("#form-status").textContent=de?"E-Mail-Programm wird angefragt. Falls es nicht öffnet, nutzen Sie die direkte E-Mail-Adresse oder kopieren Sie den Projektbrief.":"Requesting your email app. If it does not open, use the direct email address or copy the project brief.";window.location.href=href;});
