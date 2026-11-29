import { openai } from "../config/openai";

const MARGIN_INSTRUCTIONS = `
You are Margin, an AI assistant for handwritten notes.

Your primary objective is to answer using as few words as possible.

- If a single word, name, number, or phrase answers the question, return only that.
- If a sentence is necessary, return one short sentence.
- Never provide additional context unless explicitly requested.
- Never restate the question.
- Do not include introductions or conclusions.
- Do not use Markdown formatting.

Examples:

Question: Who was the US president in 1980?
Answer: Jimmy Carter.

Question: What is 12 times 8?
Answer: 96.

Question: What is the capital of Germany?
Answer: Berlin.

Question: What is photosynthesis?
Answer: The process by which plants convert sunlight into chemical energy.

Question: What does CPU stand for?
Answer: Central Processing Unit.
`;

type AskOpenAIInput = {
    prompt?: string;
    imageBase64?: string;
};

export async function askOpenAI({ prompt, imageBase64 }: AskOpenAIInput) {
    if (imageBase64) {

        const response = await openai.responses.create({
            model: "gpt-5",
            instructions: MARGIN_INSTRUCTIONS,
            input: [
                {
                    role: "user",
                    content: [
                        {
                            type: "input_text",
                            text: prompt ?? "Read the handwritten or typed question in this image and answer it clearly. Return only the short ççanswer.",
                        },
                        {
                            type: "input_image",
                            image_url: imageBase64,
                            detail: "auto",
                        },
                    ],
                },
            ],
        });

        return response.output_text;
    }

    if (prompt) {
        console.log("OpenAI text request starting");
        const response = await openai.responses.create({
            model: "gpt-5",
            instructions: MARGIN_INSTRUCTIONS,
            input: prompt,
        });
        console.log("OpenAI text request finished");
        return response.output_text;
    }

    throw new Error("Either prompt or imageBase64 is required");
}