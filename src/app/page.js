"use client"

import Image from "next/image";
import Link from "next/link"

export default function Home() {
  function Getstarted() {
    localStorage.setItem("readtext", document.getElementById("textInput").value);
    localStorage.setItem("howmanywords", document.getElementById("wpm").value);
    window.location.href = "/reader"
  } 
  return (
    <div>
      <h1 className = "text-6xl font-bold" > 
        Just Read Faster
      </h1>
      <br/>
      <p>
           I like potatos
        </p> 
        <textarea id = "textInput" placeholder = "paste text here" rows = "30" cols = "30">
        </textarea>
        <br/>
        <input id = "wpm" type = "range" min = "60" max = "1000" defaultValue = "300"/>
        <br/>
        
        <button id = "StartButton" onClick={Getstarted}>Get Started</button> 
    </div>
  );
}
