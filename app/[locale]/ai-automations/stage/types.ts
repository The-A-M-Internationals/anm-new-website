export type AiService = { title: string; description: string; badge: string | null; items: string[]; href: string; says: string[] };

type Leaf = { value: string };
/** Shape of the "aiStage" dictionary as the components read it (its lists are not typed by the generated dictionary types). */
export type StageDict = {
    again: Leaf;
    says: Leaf[][];
    build: { sub: Leaf; status: Leaf[]; dimsLabel: Leaf; dims: Leaf[]; added: Leaf; fresh: Leaf; forms: Leaf; rules: Leaf; ask: Leaf; building: Leaf; members: Leaf; list: Leaf[]; chips: Leaf[] };
    night: { sub: Leaf; status: Leaf[]; cols: Leaf[]; ents: Leaf[]; states: Leaf[]; tests: Leaf; passed: Leaf; sent: Leaf };
    cloud: { sub: Leaf; status: Leaf[]; label: Leaf; data: Leaf[]; connected: Leaf; model: Leaf; models: Leaf[]; ask: Leaf; answer: Leaf; chart: Leaf; months: Leaf[]; none: Leaf };
};
