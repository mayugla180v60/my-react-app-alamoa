import { useState } from "react";

const NameForm = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <label>
        名前：
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>あなたの名前：{name}</p>
    </div>
  )
};

export default NameForm;