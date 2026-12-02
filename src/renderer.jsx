import { createRoot } from "react-dom/client";
import Calculator from "./components/Calculator";
import store from "./redux/store";
import { Provider } from "react-redux";

const App = ()=> {
    return (
        <Provider store={store}>
          <Calculator />
        </Provider>
      )
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App/>);