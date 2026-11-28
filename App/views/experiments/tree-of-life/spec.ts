/** Route params for the node route - mirrors `PARAM` in `./constants`. */
export type Params = {
  nodeId: string;
};

/**
 * One node as it sits in the loaded subtree, described structurally.
 *
 * The generated result types nest a *different* type at every level, so a
 * recursive walk cannot be written against them. This is the shape the whole
 * tree shares, which is what `find` traverses and hands back.
 */
export type TaxonNode = {
  nodeId: string;
  ottId?: number | null;
  name?: string | null;
  rank?: string | null;
  numTips?: number | null;
  /** Descriptive fields the detail panel reads; the tree itself ignores them. */
  assetId?: string | null;
  /** Resolved from `assetId`; the panel renders this, not the id. */
  asset?: { url?: string | null } | null;
  description?: string | null;
  visualStatus?: string | null;
  ancestor?: TaxonNode | null;
  descendants?: readonly (TaxonNode | null)[] | null;
};
