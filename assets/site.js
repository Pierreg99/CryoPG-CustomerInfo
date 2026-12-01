"use strict";
const root=document.documentElement;
const controls=document.querySelectorAll("[data-language]");
function language(value){if(!["de","en"].includes(value))return;root.lang=value;root.dataset.language=value;controls.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===value)));}
controls.forEach(b=>b.addEventListener("click",()=>language(b.dataset.language)));
language("de");
const form=document.querySelector("#project-form");
form.querySelector("button[type=submit]").disabled=false;
form.addEventListener("submit",event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const de=root.lang==="de";const labels=de?["Projekt","Leistung","Budget","Termin","Anforderungen"]:["Project","Service","Budget","Timeline","Requirements"];const body=["project","service","budget","timeline","message"].map((key,i)=>labels[i]+": "+String(data.get(key)||"")).join("\n\n");const href="mailto:pierregnauk14@gmail.com?subject="+encodeURIComponent(de?"Projektanfrage / "+data.get("project"):"Project inquiry / "+data.get("project"))+"&body="+encodeURIComponent(body);document.querySelector("#form-status").textContent=de?"E-Mail-Programm wird angefragt. Falls es nicht öffnet, nutzen Sie die direkte E-Mail-Adresse.":"Requesting your email app. If it does not open, use the direct email address.";window.location.href=href;});
