import { useContext, useEffect } from "react"
import { Studentcontext } from "../context/Studentcontextprovider"

const Addstudent = () => {
    const { student, setstudent, formdata, setformdata } = useContext(Studentcontext)

    const handlechange = (evt) => {
        const { name, value } = evt.target;
        //this for which html input triggered this event ,get input value as object use name attribute "name":"iswarya" name:"cse" name:20 name:"[ish@gmail.com](mailto\:ish@gmail.com)"

        setformdata((previousdata) => ({
            ...previousdata, [name]: value
            //take previous data and check new object
            //...previousdata for avoid losing other inputs such as department,age,mail
            //[name]\:value=name:"ish"
            //[name]\:value=department:"CSE"
            //[name]\:value=age:21
            //[name]\:value=email\:ish\@gmail.com
        }))
    }

    const handlesubmit = (evt) => {
        evt.preventDefault()

        const nameregex = /^[A-Za-z ]+$/

        const ageregex = /^(1[8-9]|[2-9][0-9])$/

        const emailregex = /^[^\s@]+@[^\s@]+.[^\s@]+$/

        if (!formdata.name.trim()) {
            alert("Please enter your name")
            return
        }

        if (!nameregex.test(formdata.name)) {
            alert("Enter a valid name")
            return
        }

        if (!formdata.department) {
            alert("Please select a department")
            return
        }

        if (!formdata.age) {
            alert("Please enter your age")
            return
        }

        if (!ageregex.test(formdata.age)) {
            alert("Enter valid age between 18 and 99")
            return
        }

        if (!formdata.email) {
            alert("Please enter your email")
            return
        }

        if (!emailregex.test(formdata.email)) {
            alert("Enter correct mail")
            return
        }

        const newstudent = {
            id: student.length + 1,
            name: formdata.name,
            department: formdata.department,
            age: formdata.age,
            email: formdata.email
        }

        setstudent((previousstudents) => [
            ...previousstudents, newstudent
        ])

        setformdata({
            name: "",
            department: "",
            age: "",
            email: ""
        })
    }

    return (
        <div className="min-h-screen bg-[#FEF1F6] flex justify-center items-start px-4 py-10">

            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 sm:p-8">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-[#fc074c]">
                        Add New Student
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Enter the student details below
                    </p>
                </div>

                <form onSubmit={handlesubmit} className="w-full">

                    <div className="flex flex-col gap-6">

                        {/* Name */}
                        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] items-center gap-2 md:gap-5">

                            <label htmlFor="name" className="text-[#fc074c] font-bold">
                                Full Name:
                            </label>

                            <input id="name" name="name" value={formdata.name}
                                onChange={handlechange} type="text"
                                className="border border-pink-200 rounded-md w-full h-11 px-3 outline-none focus:border-[#FB4176] focus:ring-1 focus:ring-pink-200" placeholder="Enter your name"/>

                        </div>


                        {/* Department */}
                        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] items-center gap-2 md:gap-5">

                            <label htmlFor="Department" className="text-[#fc074c] font-bold">
                                Department:
                            </label>

                            <select id="department" name="department" value={formdata.department} onChange={handlechange} className="border border-pink-200 rounded-md w-full h-11 px-3 bg-white outline-none focus:border-[#FB4176] focus:ring-1 focus:ring-pink-200">

                                <option value="">
                                    Select Department
                                </option>

                                <option value="CSE">CSE</option>
                                <option value="ECE">ECE</option>
                                <option value="IT">IT</option>
                                <option value="Mech">Mech</option>
                                <option value="Civil">Civil</option>
                                <option value="EEE">EEE</option>
                                <option value="AI">AI</option>
                                <option value="MCA">MCA</option>
                                <option value="MBA">MBA</option>
                                <option value="B.COM">B.COM</option>

                            </select>

                        </div>


                        {/* Age */}
                        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] items-center gap-2 md:gap-5">

                            <label htmlFor="age" className="text-[#fc074c] font-bold">
                                Age:
                            </label>

                            <input id="age" name="age" type="text" value={formdata.age} onChange={handlechange} className="border border-pink-200 rounded-md w-full h-11 px-3 outline-none focus:border-[#FB4176] focus:ring-1 focus:ring-pink-200" placeholder="Enter your age"/>

                        </div>


                        {/* Email */}
                        <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] items-center gap-2 md:gap-5">

                            <label htmlFor="email" className="text-[#fc074c] font-bold">
                                Email:
                            </label>

                            <input id="email" name="email"
                                type="text" value={formdata.email} onChange={handlechange} className="border border-pink-200 rounded-md w-full h-11 px-3 outline-none focus:border-[#FB4176] focus:ring-1 focus:ring-pink-200" placeholder="Enter your email"/>

                        </div>


                        {/* Button */}
                        <div className="flex justify-center py-1">

                            <button type="submit" className="bg-[#FB4176] w-full sm:w-80 text-white rounded-md font-bold text-lg transition-all duration-300 hover:bg-pink-200 hover:text-pink-900 hover:shadow-md">
                                Add Student</button>

                        </div>

                    </div>

                </form>

            </div>
           

        </div>
    )
}

export default Addstudent