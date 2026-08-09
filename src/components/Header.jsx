import { Link } from "react-router-dom"
import { useContext } from "react"
import { Studentcontext } from "../context/Studentcontextprovider"

const Header = () => {

    const { search, setsearch } = useContext(Studentcontext)

    return (

        <div className="bg-[#FEF1F6] p-4 md:p-6">

            <div className="max-w-7xl mx-auto">

                {/* Top section */}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <h1 className="text-2xl md:text-3xl font-bold text-[#fc074c]">
                        StudentHub
                    </h1>

                </div>


                {/* Search */}

                <div className="mt-5 flex justify-between">

                    <input type="text" value={search} onChange={(evt) => setsearch(evt.target.value)} className="w-full md:w-[50%] border border-pink-200 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-pink-300"
                        placeholder="Search student by name..."/>
                         <Link to="/favourite" className="bg-[#fc074c] text-white px-5 py-2 rounded-md font-semibold text-center hover:bg-pink-600">
                        Favourite Students
                    </Link>

                </div>

            </div>
             

        </div>
    )
}

export default Header