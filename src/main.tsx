import ReactDOM from "react-dom/client";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import App from "./App";
import { Intro } from "./scene/Interface";
import "./styles.css";
const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, <App />);
} else {
  ReactDOM.createRoot(root).render(<App />);
}
ReactDOM.createRoot(document.getElementById("intro-root")!).render(<Intro />);
