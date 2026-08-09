import { useContext } from "react";
import { Studentcontext } from "../context/Studentcontextprovider";
import Studentlist from "../components/Studentlist";
import Header from "../components/Header";
import Addstudent from "../components/Addstudent";

const Home = () => {

    const {
        student,
        addstudent,
        deletedstudent
    } = useContext(Studentcontext);

    return (
        <div className="min-h-screen bg-[#FEF1F6]">

            <Header />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

                {/* Dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

                    {/* Total Students */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <p className="text-gray-500 font-medium">
                            Total Students
                        </p>

                        <h2 className="text-3xl font-bold text-[#fc074c] mt-2">
                            {student.length}
                        </h2>
                    </div>


                    {/* Favourite Students */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <p className="text-gray-500 font-medium">
                            Favourite Students
                        </p>

                        <h2 className="text-3xl font-bold text-green-500 mt-2">
                            {addstudent.length}
                        </h2>
                    </div>


                    {/* Deleted Students */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <p className="text-gray-500 font-medium">
                            Deleted Students
                        </p>

                        <h2 className="text-3xl font-bold text-red-500 mt-2">
                            {deletedstudent.length}
                        </h2>
                    </div>

                </div>


                {/* Student List */}
                <div className="bg-white rounded-xl shadow-md p-5">

                    <Studentlist />

                </div>


                {/* Add Student */}
                <div className="bg-white rounded-xl shadow-md p-6 mt-6">

                    <Addstudent />

                </div>


                {/* Recently Deleted Students */}
                <div className="bg-[#FEF1F6] rounded-xl shadow-md p-6 mt-6">

                    <h2 className="text-xl font-bold text-[#fc074c]">
                        Recently Deleted Students
                    </h2>

                    {deletedstudent.length === 0 ? (

                        <p className="text-gray-500 mt-3">
                            No students have been deleted yet.
                        </p>

                    ) : (

                        <div className="mt-4 space-y-3 flex flex-col ml-4">

                            {deletedstudent.map((item) => (

                                <div
                                    key={item.id}
                                    className="flex flex-col rounded-lg p-4"
                                >

                                    <div>
                                        <p className="font-bold text-gray-800">
                                            {item.name}
                                        </p>

                                        <p className="text-gray-500">
                                            {item.department}
                                        </p>
                                    </div>

                                    <p className="text-gray-500 mt-2 sm:mt-0">
                                        {item.email}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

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
    );
};

export default Home;