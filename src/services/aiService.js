import Groq from "groq-sdk";

const groq = new Groq({

  apiKey:
    import.meta.env
      .VITE_GROQ_API_KEY,

  dangerouslyAllowBrowser: true,
});

export const generateAIResponse =
  async (prompt) => {

    try {

      const completion =
        await groq.chat.completions.create({

          model:
            "llama-3.3-70b-versatile",

          messages: [
            {
              role: "system",

              content:
                `
                You are an AI productivity assistant.

                Help users with:
                - productivity
                - workflows
                - task planning
                - note summaries
                - focus strategies
                `,
            },

            {
              role: "user",

              content: prompt,
            },
          ],
        });

      return completion
        .choices[0]
        .message.content;

    } catch (error) {

      console.log(error);

      throw new Error(
        "AI generation failed"
      );
    }
  };