import "./App.css";
import Header from "./Components/Header";
import Entry from "./Components/Entry";
import data from "./data";

function App() {
  const entryElements = data.map((entry) => (
    <Entry key={entry.id} {...entry} />
  ));

  return (
    <>
      <main className="container">{entryElements}</main>
    </>
  );
}

export default App;
