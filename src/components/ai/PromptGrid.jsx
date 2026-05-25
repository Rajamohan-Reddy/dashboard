import PromptCard from "./PromptCard";

import { prompts } from "../../data/prompts";

function PromptGrid() {

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

      {prompts.map((item) => (

        <PromptCard
          key={item.id}
          item={item}
        />
      ))}

    </div>
  );
}

export default PromptGrid;