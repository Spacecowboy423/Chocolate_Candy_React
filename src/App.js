import './App.css';
import Header from './Header';
import CandyContainer from "./CandyContainer.js";

function App() {
  const headingTitle = "🍭 React-ive Chocolate Candy Boxes 🍭";
  return (
    <div className="App">
      <Header headingTitle={headingTitle} />
      <CandyContainer />
    </div>
  );
}

export default App;
