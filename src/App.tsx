import { Button } from "./components/Button";
import { TextField } from "./components/TextField";

function App() {
  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "10px",
        }}
      >
        <Button>Привет</Button>
        <Button variant="secondary">Привет</Button>
      </div>

      <div
        style={{
          maxWidth: "280px",
          display: "flex",
          flexDirection: "column",
          gap: "5px",
        }}
      >
        <TextField label="Label" />
        <TextField label="Label" error />
        <TextField label="Label" disabled />
        <TextField label="Label" disabled value={"hello"} />
      </div>
    </>
  );
}

export default App;
