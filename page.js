/* The page of the teaser, for both languages. */
"use strict";
const TEASER = new URL("play/index.html", document.currentScript.src);   // the Polish page lies one folder deeper
const $ = id => document.getElementById(id);
let frame = null, hiding = 0;

$("lang").onclick = () => {   // a link to the other page; the choice counts the next time, too
  try { localStorage.setItem("three-minutes-slow-lang", $("lang").hreflang); } catch (e) { /* only for this visit then */ }
};

function awake() {   // the two buttons show themselves for a moment, so that they are not in the picture
  $("screen").classList.add("awake");
  clearTimeout(hiding);
  hiding = setTimeout(() => $("screen").classList.remove("awake"), 2500);
}

function start() {   // nothing of the teaser is loaded before this
  frame = document.createElement("iframe");
  frame.title = "Three Minutes Slow";
  frame.allow = "fullscreen; autoplay";
  frame.src = TEASER + "?lang=" + document.documentElement.lang;
  frame.onload = () => {
    frame.contentWindow.focus();
    frame.contentWindow.addEventListener("mousemove", awake);
  };
  $("screen").prepend(frame);
  $("screen").hidden = false;
  $("page").hidden = true;
  $("full").hidden = !document.fullscreenEnabled;
  awake();
}

function stop() {   // the frame goes, and its memory and sound with it
  if (document.fullscreenElement) document.exitFullscreen();
  frame.remove();
  frame = null;
  $("screen").hidden = true;
  $("page").hidden = false;
  $("watch").focus();
}

$("watch").onclick = () => { history.pushState({ screen: true }, ""); start(); };
$("close").onclick = () => history.back();
window.onpopstate = () => { if (frame) stop(); };   // so the button "back" of the browser closes it too
$("full").onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else $("screen").requestFullscreen().catch(() => { $("full").hidden = true; });
  frame.contentWindow.focus();
};
$("screen").addEventListener("mousemove", awake);
$("screen").addEventListener("focusin", awake);
