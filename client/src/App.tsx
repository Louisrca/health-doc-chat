import Chat from "./components/Chat/Chat";
import SideBar from "./components/Sidebar/SideBar";

function App() {
  return (
    <div className="flex h-screen bg-olive-100">
      <SideBar />
      <main className="flex-1">
        <Chat />
      </main>
    </div>
  );
}

export default App;
