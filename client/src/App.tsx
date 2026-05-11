import { Route, Routes } from "react-router";
import SideBar from "./components/containers/Sidebar/SideBar";
import Home from "@Pages/home/Home";

function App() {
  return (
    <div className="flex h-screen bg-olive-50">
      <SideBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/conversation/:id" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
