import { useState } from "react";
import "./styles.css";
import explorer from "./folderData";
import Folder from "./components/Folder";
import useTraverseTree from "./hooks/use-traverse-trees";

export default function App() {
  const [explorerData, setExplorerData] = useState(explorer);
  console.log(explorer.name);

  const { insertNode } = useTraverseTree();

  const handleInsertNode = (folderId: string, item: any, isFolder: boolean) => {
    const finalTree: any = insertNode(explorerData, folderId, item, isFolder);
    setExplorerData(finalTree);
  };
  return (
    <div className="App">
      <Folder handleInsertNode={handleInsertNode} explorer={explorerData} />
    </div>
  );
}
