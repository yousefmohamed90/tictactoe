"use client";
import { useEffect, useState } from "react";
import Cell from "./components/Cell";
const winningCombos=[
  [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
]
export default function Home() {
 const[cells,setCells]=useState(Array(9).fill(null));
 const [go,setGo]=useState("circle")
 const [winningMessage,setwinningMessage]=useState("");
 useEffect(()=>{
  winningCombos.forEach((combo)=>{
    const circleWins=combo.every((cell)=>cells[cell]==="circle");
    const crossWins=combo.every((cell)=>cells[cell]==="cross");
   if (circleWins){
  setwinningMessage("CIRCLE WINS !");
   }
   else if(crossWins){
   setwinningMessage("CROSS WINS !");
   }
   else if(cells.every((cell)=>cell!==null) && !winningMessage){
    setwinningMessage("DRAW !");
   }  
  })
 }, [cells,winningMessage]);

useEffect(()=>{
if(winningMessage){  
const timer=setTimeout(()=>{
  setCells(Array(9).fill(null));
  setGo("circle");
  setwinningMessage("");
},2000)
return ()=> clearTimeout(timer);
}
},[winningMessage])

  return (
   <div className="game-container">
      <h1>XO GAME</h1>  
      <div className="game">   
      {cells.map((cell,index)=>(
      <Cell id={index} go={go} setGo={setGo} key={index} cells={cells} setCells={setCells} cell={cell} winningMessage={winningMessage}/>
      ))}
      </div>
      <div className="winnermessage">{winningMessage}</div>
    {!winningMessage && <div className="turn">{`it's now ${go} turn `}</div>}
    </div>
 
  );
}
