import Router from "./Router";

import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Router />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#18181b",
            color: "#fff",
            border: "1px solid #27272a",
          },
        }}
      />
    </>
  );
}

export default App;