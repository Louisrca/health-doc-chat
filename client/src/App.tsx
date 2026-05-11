import { Outlet, Route, Routes } from "react-router";
import SideBar from "./components/containers/Sidebar/SideBar";
import Home from "@Pages/home/Home";

const Layout = () => (
  <div className="flex h-screen bg-olive-50">
    <SideBar />
    <main className="flex-1">
      <Outlet />
    </main>
  </div>
);

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/conversation/:id" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
