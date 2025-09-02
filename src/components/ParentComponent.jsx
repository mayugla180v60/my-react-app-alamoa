
import { Children, useState } from "react";

const ParentComponent = () => {
  const [name, setName] = useState("Mayu");

  return (
    <div>
      <ChildComponent name={name} />
      <button onClick={() => setName("mona")}>名前を変更</button>
    </div>
  );
};

const ChildComponent = ({ name }) => {
  return <h1>こんにちは、{name}さん！</h1>;
};

export default ParentComponent;