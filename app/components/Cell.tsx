import type { Dispatch, SetStateAction } from 'react';
type cellProps={
    id:number;
    go:string;
    setGo:Dispatch<SetStateAction<string>>;
    cells:string[];
    setCells:Dispatch<SetStateAction<string[]>>;
    cell:string
    winningMessage:string;
}
const Cell=({go,setGo,id,cells,setCells,cell,winningMessage}:cellProps)=>{
const handleClick=()=>{
if(winningMessage){
    return;
}    
const taken=!!cells[id];
if(!taken){
if(go==="circle"){
handleChange("circle");
setGo("cross");
}
else if(go==="cross"){
handleChange("cross");
setGo("circle");
}
}
}
const handleChange=(cellToChange:string)=>{
let cellscopy=[...cells];
cellscopy[id]=cellToChange;
setCells(cellscopy)
}
    return(
    <div className="square" onClick={handleClick}>
        <div className={cell}>{cell?(cell==="circle"?"O":"X"):""}</div>
    </div>
)
}
export default Cell;