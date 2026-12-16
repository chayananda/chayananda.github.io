# CDS 2.0 alpha — naming contract

See token-contract.json for the mapping of all 45 legacy keys. color.dark.tokens.json is a DTCG 2025.10 color-only catalog; it is an architecture artifact, not yet the deployed source. The original A/B bridge remains the production candidate until migration and QA are complete.

Figma retains the old collection name and A/B modes for compatibility. Reference colors are a separate collection; all existing color variable IDs are preserved and now alias numbered palette or semantic values. Use semantic tokens in UI, component tokens only where independent control is needed. New palette ramps and additional roles are experimental, pending contrast and perceptual QA. The original CSS values are unchanged.

Canonical dot notation → Figma slash notation → CSS --cds- prefix. Existing legacy keys remain until consumers migrate. See the personal CDS handbook for rationale and release process.

The CSS generator now declares the 45 canonical `--cds-` properties and emits legacy aliases for existing consumers. The export plugin resolves color references across local collections. The color catalog is still staged and not yet consumed directly by the generator. Root tokens use DTCG `$root` for roles with child variants. The full DTCG schema and desktop plugin runtime have not been tested.
