import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import './App.css';
import Layout from "./components/layout";
import Home from "./components/jioWelcome/home";

function App() {
  return (
    <Layout></Layout>
  );
}

export default App;
