import { useEffect, useState } from "react";
import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "firebase/firestore";

import { db } from "./firebase";

export default function BranchManager({ setActiveBranch }) {

const [branches,setBranches] = useState([]);
const [branchName,setBranchName] = useState("");


const branchRef = collection(db,"branches");

const loadBranches = async () => {
const snapshot = await getDocs(branchRef);

setBranches(
snapshot.docs.map(d =>({
id:d.id,
...d.data()
}))
);
};

useEffect(()=>{
loadBranches();
},[]);

const addBranch = async()=>{

if(!branchName) return;

if(branches.length >=5){
alert("Maximum 5 branches only");
return;
}

await addDoc(branchRef,{
name:branchName,
createdAt:new Date()
});

setBranchName("");
loadBranches();

};

const removeBranch = async(id)=>{
await deleteDoc(doc(db,"branches",id));
loadBranches();
};

return (
<div>

<h2>Branches</h2>

<input
placeholder="Branch name"
value={branchName}
onChange={(e)=>setBranchName(e.target.value)}
/>

<button onClick={addBranch}>
Add Branch
</button>

<hr/>

{branches.map(branch=>(
<div
key={branch.id}
style={{
padding:"20px",
marginBottom:"15px",
border:"1px solid #ddd",
borderRadius:"10px",
cursor:"pointer"
}}
>

<h3
onClick={()=>setActiveBranch(branch)}
>
{branch.name}
</h3>

<button
onClick={()=>removeBranch(branch.id)}
>
Delete
</button>

</div>
))}

</div>
);
}