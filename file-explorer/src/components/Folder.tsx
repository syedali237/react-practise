import { useState } from "react";

function Folder(explorer: any) {
  console.log(explorer);

  const [expand, setExpand] = useState(false);

  if (explorer.explorer.isFolder) {
    return (
      <div style={{ marginTop: 5 }}>
        <div className="folder" onClick={() => setExpand(!expand)}>
          <span>FOLDER: {explorer.explorer.name}</span>
        </div>

        <div style={{ display: expand ? "block" : "none", paddingLeft: 25 }}>
          {explorer.explorer.items.map((exp: any) => {
            return <Folder explorer={exp} key={exp.id} />;
          })}
        </div>
      </div>
    );
  } else {
    return <span className="file"> {explorer.explorer.name} </span>;
  }
}

export default Folder;
