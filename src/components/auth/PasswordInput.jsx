import { useState } from "react";

import {
  Eye,
  EyeOff,
} from "lucide-react";

function PasswordInput(props) {

  const [show, setShow] =
    useState(false);

  return (
    <div className="relative">

      <input
        type={show ? "text" : "password"}
        className="input pr-12"
        {...props}
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-white"
      >
        {show ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>

    </div>
  );
}

export default PasswordInput;