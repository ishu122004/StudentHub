import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Studentcontextprovider from "./context/Studentcontextprovider";

import Studentlist from "./components/Studentlist";
import Addstudent from "./components/Addstudent";
import Favouritestudent from "./components/Favouritestudent";
import Header from "./components/Header";

function App() {

    return (

        <BrowserRouter>

            <Studentcontextprovider>

                <Routes>

                    {/* front page */}
                    <Route path="/" element={<Home />}/>

                    {/* student list page */}
                    <Route path="/studentlist" element={
                            <>
                                <Header />
                                <Studentlist />
                            </>}/>

                    {/* Add student page */}
                    <Route path="/addstudent" element={<Addstudent />}/>

                    {/* favourite page */}
                    <Route path="/favourite" element={<Favouritestudent />}/>

                </Routes>

            </Studentcontextprovider>

        </BrowserRouter>

    );
}

export default App;
