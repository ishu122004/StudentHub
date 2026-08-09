import { useContext, useEffect } from "react"
import { Studentcontext } from "../context/Studentcontextprovider"

const Favouritestudent = () => {

    const {
        student,
        setstudent,
        addstudent,
        setaddstudent
    } = useContext(Studentcontext)

    useEffect(() => {
        console.log("Student list updated")
    }, [student])

    useEffect(() => {
        console.log("Favourite list updated:", addstudent)
    }, [addstudent])


    const removefavourite = (id) => {

        console.log("button clicked")
        console.log(id)

        // Find the student that we are removing
        const removedstud = addstudent.find(
            (item) => item.id === id
        )

        console.log("student selected for remove", removedstud)


        // Remove student from favourite
        const tempfavourite = addstudent.filter(
            (item) => item.id !== id
        )

        setaddstudent(tempfavourite)


        // Check whether student already exists
        // in the main student list
        const isExist = student.some(
            (check) => check.id === id
        )

        if (isExist) {
            console.log("already in studentlist")
            return
        }


        // Add removed favourite back to student list
        const updatedstudentlist = [
            ...student,
            removedstud
        ]

        console.log("updated successfully")

        setstudent(updatedstudentlist)
    }


    return (

        <div className="min-h-screen bg-[#FEF1F6] p-4 md:p-8">

            {/* Page heading */}

            <div className="max-w-7xl mx-auto mb-6">

                <h1 className="text-2xl md:text-3xl font-bold text-pink-600">
                    Favourite Students
                </h1>

                <p className="text-gray-500 mt-1">
                    Students you have added to your favourites
                </p>

            </div>


            {/* Table container */}

            <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">

                {
                    addstudent.length === 0 ? (

                        // Empty state

                        <div className="flex flex-col items-center justify-center py-16 px-4">

                            <h2 className="text-xl font-semibold text-gray-700">
                                No Favourite Students
                            </h2>

                            <p className="text-gray-500 mt-2 text-center">
                                Add students from the Student List to see them here.
                            </p>

                        </div>

                    ) : (

                        // Table

                        <div className="overflow-x-auto">

                            <table className="w-full border-collapse">

                                <thead>

                                    <tr className="bg-pink-100 border-b border-pink-200">

                                        <th className="p-4 text-left font-bold text-gray-700 whitespace-nowrap">
                                            ID
                                        </th>

                                        <th className="p-4 text-left font-bold text-gray-700 whitespace-nowrap">
                                            Name
                                        </th>

                                        <th className="p-4 text-left font-bold text-gray-700 whitespace-nowrap">
                                            Department
                                        </th>

                                        <th className="p-4 text-left font-bold text-gray-700 whitespace-nowrap">
                                            Age
                                        </th>

                                        <th className="p-4 text-left font-bold text-gray-700 whitespace-nowrap">
                                            Email
                                        </th>

                                        <th className="p-4 text-center font-bold text-gray-700 whitespace-nowrap">
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {
                                    addstudent.map((item) => {

                                            return (

                                                <tr key={item.id}
                                                    className="border-b border-gray-100 hover:bg-pink-50 transition">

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

                                                    <td className="p-4 text-center">

                                                        <button onClick={() => removefavourite(item.id)} className="bg-red-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-600 transition">
                                                            Remove
                                                        </button>

                                                    </td>

                                                </tr>

                                            )

                                        })
                                    }

                                </tbody>

                            </table>

                        </div>

                    )
                }

            </div>
             <div className="text-center pt-2 pb-5">
    <p className="text-sm text-gray-400">
        StudentHub • Student Management System
    </p>

    <p className="text-xs text-gray-400 mt-1">
        Manage student records with a simple and user-friendly dashboard.
    </p>

    <p className="text-xs text-gray-400 mt-2">
        Built with React.js • Tailwind CSS
    </p>
</div>

        </div>
    )
}

export default Favouritestudent