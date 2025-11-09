import { useState } from "react";
import styles from "./input.module.css"

const Input = ({hint,towns,handleChange,search,setSearch}) => {
  const[condition,setCondition]=useState(true)

const searchHandler=(e)=>{
  const data=e.target.value
handleChange(data) 
console.log(data);
setCondition(true)
}

const suggestData=(town)=>{
setSearch(town)
setCondition(false)
}

  return (
    <div className="input">
      <label htmlFor="input" >
        {hint}
      </label>
      <input
        type="text"
        id="input"
        
        onChange={searchHandler}
        value={search}
        // onBlur={()=>setCondition(false)}
       

      />
      {(search.length>0 && condition  )? <div >{towns.map((town,index)=><div key={index} className={styles.inputCity}  onClick={()=>suggestData(town)}>{town}</div>)}</div>:null }
    </div>
  );
};

export default Input;
