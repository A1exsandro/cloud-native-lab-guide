// The only description of the architecture on the site (ADR-0003).
// It is validated when the build imports it: an error here fails `npm run build`.
import { z } from 'astro/zod';
import raw from './architecture.json';

const containerKinds = ['cloud', 'network', 'host', 'cluster', 'namespace'] as const;
const leafKinds = ['external', 'ingress', 'service', 'datastore', 'job'] as const;

const nodeSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().min(1),
  kind: z.enum([...containerKinds, ...leafKinds]),
  parent: z.string().optional(),
  summary: z.string().min(1).optional(),
  // Path in cloud-native-lab, linked at the `lab` release tag.
  source: z
    .string()
    .regex(/^[\w./-]+$/)
    .optional(),
  // Slug of the chapter that builds this part, once it exists.
  chapter: z.string().optional(),
  public: z.boolean().optional(),
});

const schema = z
  .strictObject({
    lab: z.string().regex(/^v\d+\.\d+\.\d+$/),
    nodes: z.array(nodeSchema).min(1),
    connections: z.array(z.strictObject({ from: z.string(), to: z.string(), label: z.string().min(1) })),
  })
  .superRefine((data, ctx) => {
    const byId = new Map(data.nodes.map((node) => [node.id, node]));
    const issue = (message: string) => ctx.addIssue({ code: 'custom', message });

    if (byId.size !== data.nodes.length) issue('node ids must be unique');
    for (const node of data.nodes) {
      const parent = node.parent ? byId.get(node.parent) : undefined;
      if (node.parent && !parent) issue(`${node.id}: unknown parent "${node.parent}"`);
      if (parent && !(containerKinds as readonly string[]).includes(parent.kind)) {
        issue(`${node.id}: parent "${parent.id}" is a ${parent.kind}, not a container`);
      }
      if (node.kind !== 'external' && !node.parent && node.kind !== 'cloud')
        issue(`${node.id}: needs a parent`);
    }
    for (const { from, to } of data.connections) {
      for (const end of [from, to])
        if (!byId.has(end)) issue(`connection ${from} -> ${to}: unknown node "${end}"`);
    }

    // Private details must never reach the site (ADR-0003, style guide).
    const text = JSON.stringify(data);
    if (/\b\d{1,3}(\.\d{1,3}){3}\b/.test(text)) issue('the data contains an IP address');
    if (/\b\d{12}\b/.test(text)) issue('the data contains a 12-digit number (AWS account ID?)');
  });

const result = schema.safeParse(raw);
if (!result.success) {
  throw new Error(`src/data/architecture.json is invalid:\n${z.prettifyError(result.error)}`);
}

export const architecture = result.data;
export type ArchitectureNode = (typeof architecture.nodes)[number];

export const isContainer = (node: ArchitectureNode) =>
  (containerKinds as readonly string[]).includes(node.kind);

/** Where a node links to: its chapter if written, otherwise the lab source at the pinned tag. */
export function nodeHref(node: ArchitectureNode): string | undefined {
  if (node.chapter) return `/${node.chapter}/`;
  if (node.source) {
    const view = /\.\w+$/.test(node.source) ? 'blob' : 'tree'; // file or directory
    return `https://github.com/A1exsandro/cloud-native-lab/${view}/${architecture.lab}/${node.source}`;
  }
  return undefined;
}
