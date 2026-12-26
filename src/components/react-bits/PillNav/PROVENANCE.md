# Pill Nav provenance

Official free React Bits TypeScript + CSS registry component.

- Registry: https://reactbits.dev/r/PillNav-TS-CSS.json
- Audited SHA-256: 0DB9988662534BC0C78380B253F4D64F8D23CA209AB5EB6C66C97B5E790731CF
- License: ../LICENSE.md
- Runtime dependencies: none

Local adaptations: synchronize the settings ref after React commits; schedule
initial responsive measurement and state changes through requestAnimationFrame
for compatibility with strict React lint. Original interaction, animation and
rendering logic is otherwise retained. The portfolio wrapper provides the
approved theme palette, anchor tracking, layout and native theme control.
