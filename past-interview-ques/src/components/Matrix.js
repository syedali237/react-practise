function Matrix() {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const gridCol = {
    display: "grid",
    // gridTemplateColumns: "repeat(3, 1fr)",
    gridTemplateColumns: "auto auto auto",
    gap: "10px",
    maxWidth: "300px",
    padding: "16px",
  };

  const gridItem = {
    backgroundColor: "#f0f0f0",
    border: "2px solid black",
    padding: "20px",
    textAlign: "center",
    fontSize: "24px",
    borderRadius: "8px",
  };

  return (
    <div style={gridCol}>
      {items.map((items, index) => (
        <div key={index} style={gridItem}>
          {items}
        </div>
      ))}
    </div>
  );
}

export default Matrix;
