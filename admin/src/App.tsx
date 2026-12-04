import { UiShowcase } from "@/pages/UiShowcase.tsx";

function App() {
  if (import.meta.env.DEV && window.location.pathname === "/ui") {
    return <UiShowcase />;
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Welcome to the Admin</h1>
    </>
  );
}

export default App;
