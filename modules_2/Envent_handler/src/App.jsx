/* eslint-disable react/prop-types */
// export default function App() {
//   function handler() {
//     console.log("clicked");
//   }
//   return <button onClick={handler}> Hi, I am Amena</button>;
// }

// export default function App() {
//   return (
//     <button
//       onClick={function handler() {
//         console.log("clicked");
//       }}
//     >
//       {" "}
//       Hi, I am Amena
//     </button>
//   );
// }

export default function App() {
  return (
    <>
      <Tolbar
        onPlayMovie={() => alert("playing Movie")}
        onPlayMusic={() => alert("playing Music")}
      ></Tolbar>
    </>
  );
}

function Tolbar({ onPlayMovie, onPlayMusic }) {
  return (
    <>
      <Button buttoncClick={onPlayMovie}> Hello 1</Button>
      <Button buttoncClick={onPlayMusic}> Hello 2</Button>
    </>
  );
}

function Button({ buttoncClick, children }) {
  return <button onClick={buttoncClick}>{children}</button>;
}
