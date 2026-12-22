// The "first plan" a client receives, following the A&M chatbot prototype
type Text = { type: "string"; description?: string };
type List = { type: "array"; items: Schema; minItems: number; maxItems: number };
type Obj = { type: "object"; properties: Record<string, Schema>; required: string[] };
export type Schema = Text | List | Obj;

const text: Text = { type: "string" };
const list = (items: Schema, minItems: number, maxItems: number): List => ({ type: "array", items, minItems, maxItems });
const object = (properties: Record<string, Schema>): Obj => ({ type: "object", properties, required: Object.keys(properties) });

export const PLAN_TOOL = {
  name: "create_plan",
  description: "Create the first-plan document for a visitor who described their data or business problem.",
  input_schema: object({
    topic: { ...text, description: 'Short, lower case, completes "A first plan for your ...", e.g. "month-end close"' },
    intro: { ...text, description: "Two or three sentences: what we would bring together, in which Oracle product, and what it does" },
    told_us: list(object({
      highlight: { ...text, description: 'Start of the fact, shown in bold, e.g. "3 weeks"' },
      rest: { ...text, description: 'Rest of the fact, e.g. "to close". May be empty' },
      causes: { ...text, description: "What this usually causes" },
    }), 2, 6),
    setup: list(object({ product: text, does: text, when: { ...text, description: '"First" or "Later, if you need it"' } }), 1, 4),
    setup_note: { ...text, description: "Why we would start there, and what they can keep using" },
    flow: list(object({ step: { ...text, description: "One word, e.g. Collect" }, detail: { ...text, description: "At most 10 words" } }), 4, 5),
    flow_note: { ...text, description: "How the data would first be loaded" },
    examples: list(object({
      title: { ...text, description: 'e.g. "Matching accounts."' },
      text,
      columns: list(text, 3, 4),
      rows: list(list(text, 3, 4), 1, 3),
    }), 1, 2),
    understand: object({ do: text, get: text }),
    design: object({ do: text, get: text }),
    need: list(text, 3, 5),
    call_topics: list(text, 3, 4),
  }),
};

// Checks the model returned every part in the right shape
export function matches(value: unknown, schema: Schema): boolean {
  if (schema.type === "string") return typeof value === "string";
  if (schema.type === "array") return Array.isArray(value) && value.length > 0 && value.every((v) => matches(v, schema.items));
  return !!value && typeof value === "object" &&
    schema.required.every((k) => matches((value as Record<string, unknown>)[k], schema.properties[k]));
}
