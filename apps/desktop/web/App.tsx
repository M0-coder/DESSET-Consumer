import { useState } from "react";
import { getPage, type Route } from "./navigation";
import { AppShell } from "./components/AppShell";
import { PagePlaceholder } from "./components/PagePlaceholder";

export function App() {
  const [route, setRoute] = useState<Route>("home");
  return <AppShell route={route} onNavigate={setRoute}>
    <PagePlaceholder page={getPage(route)} />
  </AppShell>;
}
