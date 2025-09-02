// import { useState, useEffect } from "react";

// const Counter = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = `カウント: ${count}`;
//     // クリーンアップ例（不要な場合は省略可）
//     return () => {
//       document.title = "React App";
//     };
//   }, [count]); // countが変わるたびに実行

//   return (
//     <div>
//       <p>カウント: {count}</p>
//       <button onClick={() => setCount(count + 1)}>増加</button>
//     </div>
//   );
// };

// export default Counter;

import { useState, useEffect } from "react";

const Counter = () => {
  const [value, setValue] = useState("");
  useEffect(() => {
    console.log(value);
  }, [value]);

  return (
    <input value={value} onChange={e => setValue(e.target.value)} placeholder="入力してください" />
  );
};

export default Counter;