# React Bits component provenance

Official free React Bits TypeScript + plain CSS registry source, installed as
part of this portfolio application. See LICENSE.md for the upstream license.

[Agent Relay](https://reactbits.dev/r/AgentRelay-TS-CSS.json) adds a configurable
accessible group label for the project scenarios in Behind the build.

Stage 2B snapshot:

- ParticleText-TS-CSS: A5E0E5CE08435825B14498770EDCA11D1AAA21243374BB8B83D74F67EE98376A
- RotatingText-TS-CSS: F9175A61C6DEEFC7A7A70381CC28AE4DA147F501EEC644DA085660447009EE02
- StarBorder-TS-CSS: 71E9FAEF2450CDAC0CDA26E99815643A23DDCFC7F04E5FF8BC73CA6896A060E6
- Particles-TS-CSS: 9C8995B22E0278D85ADD1748D192B4F8D1349ECEAE4EB355E09D69B47165D13E

Source URL pattern: https://reactbits.dev/r/{name}.json
License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md

Local changes: clarify the optional font-loading catch; synchronize callback and
settings refs after React commits; replace render-time random sorting with a
deterministic stagger ordering. Original component animation algorithms and
styles are otherwise retained. The portfolio controls responsive visibility,
motion preference, palette, animation intensity and accessible fallback markup.
