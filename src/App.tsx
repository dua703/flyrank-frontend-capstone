import { useState } from "react";
import {
  SettingsForm,
  type SettingsFormValues,
} from "./features/settings";

function App() {
  const [savedSettings, setSavedSettings] = useState<SettingsFormValues | null>(
    null,
  );

  async function handleSaveSettings(values: SettingsFormValues) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSavedSettings(values);
  }

  return (
    <main className="app">
      <SettingsForm onSubmit={handleSaveSettings} />

      {savedSettings && (
        <aside className="saved-preview">
          <h2>Saved values</h2>
          <pre>{JSON.stringify(savedSettings, null, 2)}</pre>
        </aside>
      )}
    </main>
  );
}

export default App;
