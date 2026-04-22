// const fruits=['olma','banan','gilos','mandarin','qulupnay']
// function Fruitlist(){
//     return(
//         <ul>
//             {
//                 fruits.map((fruit,index)=><li key={index}>{fruit}</li>)

//             }
//         </ul>
//     )
// }
// export default Fruitlist;

// const users=[
//     {id:1,name:'Muhammadali',age:14},
//     {id:2,name:'Alisher',age:15},
//     {id:3,name:"Mrziyo",age:13},
//     {id:4,name:"BOburjon",age:15},

// ];
// function Userlist(){
//     const kattalar=users.filter(user=>user.age>=15);
//     return(
//         <ul>
//             {kattalar.map((user)=><li key={user.id}>{user.name}</li>)}
//         </ul>
//     )
// }
// export default Userlist;
import { useState } from "react";
function FruitList(){
    // const Mevalar=document.getElementById("meva") as HTMLInputElement;
    const [value,setvalue]=useState("")
    const [items,setItems]=useState(["dovcha","banan"])
    const [tozalash,settozalash]=useState("")
    const addItems=()=>{
        setItems([...items,`${value}`])
    }
    const Clear=()=>{
        setItems("")
    }
    return (
        <div>
            <input type="text" name="" id="" value={value} onChange={(e)=>setvalue(e.target.value)}/>
            <button onClick={addItems}>Qo'shish</button>
            <button onClick={Clear}>Tozalash</button>
            <ul>
                {items.map((items,index)=><li key={index}>{items}</li>)}
            </ul>
        </div>
    )
}
export default FruitList