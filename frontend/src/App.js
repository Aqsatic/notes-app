import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import CreateNote from "./components/CreateNote";
import EditNote from "./components/EditNote";
import NotesList from "./components/NotesList";

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>My Notes App</h1>
          <nav>
            <Link to="/">All Notes</Link>
            <Link to="/create">Create New Note</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<NotesList />} />
            <Route path="/create" element={<CreateNote />} />
            <Route path="/edit/:id" element={<EditNote />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
