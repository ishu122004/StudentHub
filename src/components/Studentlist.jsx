import { useContext,useEffect } from "react"
import { Studentcontext } from "../context/Studentcontextprovider"

const Studentlist=()=>{
const {student,setstudent,addstudent,setaddstudent,search,deletedstudent,setdeletedstudent}=useContext(Studentcontext)

useEffect(() => {
console.log("Favourite updated:", addstudent);
}, [addstudent]);

const addfavourite=(item)=>{
console.log("button clicked")
console.log(item.id)

const isExist=addstudent.some((favourite)=>favourite.id===item.id)    
//some return true or false

if(isExist){
console.log("already in favourite")
return;
}

const updatedfavourite=[...addstudent,item]

console.log("updated favourite",updatedfavourite)

setaddstudent(updatedfavourite)
}


const deletestudent = (item) => {

const deleted = student.find((studentdelitem) => studentdelitem.id === item.id);

console.log("Deleted student:", deleted);

//add deletyed for deletedstudent state
setdeletedstudent((previousdeleted)=>[
    ...previousdeleted,
    deleted
])

const permanentdelete = student.filter((studentitem) => studentitem.id !== item.id);

setstudent(permanentdelete);
};


const filteredstudent=student.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))   

//search.toLowerCase() return initially "" 
//so search initially empty so its returns everything initially 
//it checks like this -> "iswarya".includes("")


return(

<div className="min-h-screen bg-[#FEF1F6] p-4 md:p-8">

    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">

        <div className="overflow-x-auto">

            <table className="w-full border-collapse">

                {/*for heading of the table */}

                <thead>

                    <tr className="bg-pink-100 border-b border-pink-200">

                        <th className="p-4 text-left whitespace-nowrap">
                            ID
                        </th>

                        <th className="p-4 text-left whitespace-nowrap">
                            Name
                        </th>

                        <th className="p-4 text-left whitespace-nowrap">
                            Department
                        </th>

                        <th className="p-4 text-left whitespace-nowrap">
                            Age
                        </th>

                        <th className="p-4 text-left whitespace-nowrap">
                            Email
                        </th>

                        <th className="p-4 text-center whitespace-nowrap">
                            Action
                        </th>

                    </tr>

                </thead>


                {/*for body of the table */}

                <tbody>

                    {
                        filteredstudent.map((item)=>{

                            const checkbutton=addstudent.some((check)=>check.id===item.id)

                            return(

                                <tr key={item.id} className="border-b border-gray-100 hover:bg-pink-50">

                                    <td className="p-4">
                                        {item.id}
                                    </td>

                                    <td className="p-4 font-semibold text-gray-800">
                                        {item.name}
                                    </td>

                                    <td className="p-4">
                                        {item.department}
                                    </td>

                                    <td className="p-4">
                                        {item.age}
                                    </td>

                                    <td className="p-4">
                                        {item.email}
                                    </td>

                                    <td className="p-4">

                                        <div className="flex justify-center items-center gap-2">

                                            <button onClick={()=>deletestudent(item)}
                                                className="bg-red-500 text-white font-semibold px-3 py-2 rounded-md hover:bg-red-600 hover:shadow-red-300">
                                                Delete
                                            </button>

                                            <button onClick={()=>addfavourite(item)} disabled={checkbutton}
                                                className={`text-white font-semibold px-3 py-2 rounded-md ${checkbutton? "bg-green-100 cursor-not-allowed text-gray-500": "bg-green-500 hover:bg-green-600"}`}>
                                                Favourite
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            )

                        })
                    }

                </tbody>

            </table>

        </div>

    </div>

</div>

)

}

export default Studentlist