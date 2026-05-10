import { Route, Routes } from "react-router";
import Chat from "./components/Chat/Chat";
import SideBar from "./components/Sidebar/SideBar";

function App() {
  return (
    <div className="flex h-screen bg-olive-100">
      <SideBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Chat />} />
          <Route path="/conversation/:id" element={<Chat />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
