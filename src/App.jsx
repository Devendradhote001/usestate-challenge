import CounterCard from "./components/CounterCard";
import NameCard from "./components/NameCard";
import UserCard from "./components/UserCard";
import VisibilityCard from "./components/VisibilityCard";

function App() {
  console.log("App Render");

  return (
    <div className="min-h-screen bg-gray-100 p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      <CounterCard />
      <NameCard />
      <UserCard />
      <VisibilityCard />
    </div>
  );
}

export default App;
