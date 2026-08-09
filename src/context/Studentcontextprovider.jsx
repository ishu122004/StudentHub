import { useState } from "react";

import { createContext } from "react";
const Studentcontext=createContext()

const Studentcontextprovider=({children})=>{
    const [student,setstudent]=useState([
        {id:1,name:"Iswarya",department:"CSE",age:21,email:"iswarya@gmail.com"},
        {id:2,name:"Sara",department:"ECE",age:19,email:"sara@gmail.com"},
        {id:3,name:"Raj",department:"IT",age:22,email:"raj@gmail.com"},
        {id:4,name:"Nithi",department:"Mech",age:22,email:"nithi@gmail.com"},
        {id:5,name:"Ramesh",department:"MCA",age:21,email:"ramesh@gmail.com"},
        
    ])
    const [addstudent,setaddstudent]=useState([])
    const [formdata,setformdata]=useState({name:"",
        department:"",age:"",email:""
    })
    const [search,setsearch]=useState("")  //initial empty search
    const [deletedstudent,setdeletedstudent]=useState([]) //for store deleted student

    return(
        <Studentcontext.Provider value={{student,setstudent,addstudent,setaddstudent,formdata,setformdata,search,setsearch,deletedstudent,setdeletedstudent}}>
            {children}
        </Studentcontext.Provider>
    )
}
export default Studentcontextprovider;
export {Studentcontext}