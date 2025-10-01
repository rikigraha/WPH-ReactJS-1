import { useState } from "react";
import ClassComponent from "./basic-component/class-component";
import FunctComponent from "./basic-component/function-component";
import Button from "./components/Button/";

function App() {
  const [count, setCount] = useState(0);

  // const wrongHandlerIncrement = () => {
  //   setCount(count + 1);
  //   setCount(count + 1);
  // };

  const rightHandlerIncrement = () => {
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <>
      <ClassComponent name="david" />
      <FunctComponent name="rizki" age={count} />
      <Button
        size="small"
        variant="primary"
        onClick={() => {
          rightHandlerIncrement();
        }}
      >
        confirm button
      </Button>
    </>
  );
}

export default App;