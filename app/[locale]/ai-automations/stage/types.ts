export type AiService = { title: string; description: string; badge: string | null; items: string[]; href: string; says: string[] };

type Leaf = { value: string };
/** Shape of the "aiStage" dictionary as the components read it (its lists are not typed by the generated dictionary types). */
export type StageDict = {
    again: Leaf;
    says: Leaf[][];
    epm: {
        app: Leaf; admin: Leaf; tabs: Leaf[]; title: Leaf; env: Leaf[]; placeholder: Leaf; commands: Leaf[]; nightCmd: Leaf; pov: Leaf[]; povVals: Leaf[]; ents: Leaf[];
        account: Leaf; months: Leaf[]; toPlan: Leaf; rows: Leaf[]; approve: Leaf; tags: Leaf[];
        ready: Leaf; plan: Leaf; building: Leaf; built: Leaf; started: Leaf; loaded: Leaf; consolidated: Leaf; morning: Leaf; connected: Leaf; reading: Leaf; answer: Leaf;
        members: Leaf; of: Leaf; forms: Leaf; rules: Leaf; tests: Leaf; beforeLogin: Leaf; sources: Leaf; none: Leaf;
    };
};
export type EpmWords = StageDict["epm"];
