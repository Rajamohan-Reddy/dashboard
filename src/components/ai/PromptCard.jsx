import {
  Copy,
} from "lucide-react";

import toast from "react-hot-toast";

function PromptCard({
  item,
}) {

  const copyPrompt = async () => {

    await navigator.clipboard.writeText(
      item.prompt
    );

    toast.success(
      "Prompt copied"
    );
  };

  return (
    <div className="card p-6">

      <div className="mb-4 inline-flex rounded-xl bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">

        {item.category}

      </div>

      <h3 className="mb-3 text-xl font-semibold">
        {item.title}
      </h3>

      <p className="mb-6 text-sm leading-relaxed text-zinc-400">
        {item.prompt}
      </p>

      <button
        onClick={copyPrompt}
        className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-medium transition hover:bg-indigo-500"
      >

        <Copy size={16} />

        Copy Prompt

      </button>

    </div>
  );
}

export default PromptCard;