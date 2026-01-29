import { useState } from "react";
import "./styles.css";
import explorer from "./folderData";
import Folder from "./components/Folder";

export default function App() {
  const [explorerData, setExplorerData] = useState(explorer);
  console.log(explorer.name);
  return (
    <div className="App">
      <Folder explorer={explorerData} />
    </div>
  );
}
