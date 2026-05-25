import {
  useState,
} from "react";

import {
  Sparkles,
  Loader2,
  WandSparkles,
} from "lucide-react";

import toast from "react-hot-toast";

import Button from "../../components/ui/Button";

import {
  generateAIResponse,
} from "../../services/aiService";

function AIHelperPage() {

  const [prompt,
    setPrompt] =
    useState("");

  const [response,
    setResponse] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  const suggestions = [
    "Generate a productive daily workflow",

    "Break my React project into tasks",

    "Summarize meeting notes",

    "Create deep work strategy",

    "Generate AI prompts for developers",

    "Improve my productivity routine",
  ];

  const handleGenerate =
    async () => {

      if (!prompt.trim()) {

        toast.error(
          "Please enter a prompt"
        );

        return;
      }

      try {

        setLoading(true);

        setResponse("");

        const result =
          await generateAIResponse(
            prompt
          );

        setResponse(result);

      } catch (error) {

        toast.error(
          "AI request failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>

        <h1 className="text-4xl font-black tracking-tight">

          AI Productivity Assistant

        </h1>

        <p className="mt-2 text-zinc-400">

          Generate workflows, summaries,
          task breakdowns, and productivity strategies using AI.

        </p>

      </div>

      {/* AI WORKSPACE */}
      <div className="card p-6">

        {/* TOP */}
        <div className="mb-6 flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">

            <Sparkles className="text-violet-400" />

          </div>

          <div>

            <h2 className="text-xl font-semibold">

              Prompt Workspace

            </h2>

            <p className="text-sm text-zinc-400">

              Ask AI to optimize your workflow

            </p>

          </div>

        </div>

        {/* INPUT */}
        <textarea
          rows="7"
          value={prompt}
          onChange={(e) =>
            setPrompt(
              e.target.value
            )
          }
          placeholder="Ask AI anything about productivity, task planning, notes, workflows..."
          className="
            input min-h-[200px]
            resize-none
          "
        />

        {/* SUGGESTIONS */}
        <div className="mt-6 flex flex-wrap gap-3">

          {suggestions.map(
            (item) => (

              <button
                key={item}
                onClick={() =>
                  setPrompt(item)
                }
                className="
                  rounded-full
                  border border-white/10
                  bg-white/5
                  px-4 py-2
                  text-sm text-zinc-300
                  transition-all duration-300
                  hover:border-violet-500
                  hover:bg-violet-500
                  hover:text-white
                "
              >

                {item}

              </button>
            )
          )}

        </div>

        {/* BUTTON */}
        <div className="mt-7">

          <Button
            onClick={
              handleGenerate
            }
            className="gap-2"
          >

            {loading ? (

              <>
                <Loader2
                  size={18}
                  className="animate-spin"
                />

                Generating...
              </>

            ) : (

              <>
                <WandSparkles size={18} />

                Generate Response
              </>
            )}

          </Button>

        </div>

      </div>

      {/* RESPONSE */}
      {response && (

        <div className="card p-6">

          <div className="mb-6 flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10">

              <Sparkles className="text-indigo-400" />

            </div>

            <div>

              <h2 className="text-xl font-semibold">

                AI Response

              </h2>

              <p className="text-sm text-zinc-400">

                Generated productivity insights

              </p>

            </div>

          </div>

          <div className="whitespace-pre-wrap leading-relaxed text-zinc-300">

            {response}

          </div>

        </div>
      )}

    </div>
  );
}

export default AIHelperPage;