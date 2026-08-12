import { useState } from "react";
import type { User } from "./types";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <Dashboard
      user={user}
      onUpdateUser={setUser}
      onLogout={() => setUser(null)}
      onUpgrade={() => setUser({ ...user, plan: "premium" })}
    />
  );
}
