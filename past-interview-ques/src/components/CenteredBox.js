function CenteredBox() {
  const centeredBox = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "2px solid black",
    backgroundColor: "#f0f0f0",
    padding: "20px",
  };

  const wrapper = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  };

  return (
    <div style={wrapper}>
      <div style={centeredBox}>Centered Box</div>
    </div>
  );
}

export default CenteredBox;
