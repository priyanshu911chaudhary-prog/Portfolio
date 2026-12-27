# Magic Bento provenance

- Official free React Bits TS + CSS source: https://reactbits.dev/r/MagicBento-TS-CSS.json
- Stage 3A registry SHA-256: CE564F9CC7E409818834AF307CDF45474E81C591362318B52A3A9511D525BFED
- License: ../LICENSE.md
- Audited dependencies: @hugeicons/react@^1.1.10, @hugeicons/core-free-icons@^4.3.3

Local adaptations: export the official built-in artwork for custom project cards,
replace unrelated integration logos and misleading demo revenue/timing labels with
illustrative project-relevant graphics, and move React ref synchronization and
initial chart measurement into commit/effect callbacks for strict lint. The
original grid, spotlight, cursor-border and artwork animation engine are retained.
Real product screenshots are deferred and can be inserted through the typed image
fields in src/content/site.ts.

Stage 3D: optional cellDecoration renders the Electric Border overlay without changing the original grid or interaction engine.
