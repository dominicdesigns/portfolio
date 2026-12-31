/* eslint-disable */
// @ts-nocheck
// Let's connect popup. Started as a copy of the Framer component (Motion/LetsConnect.tsx); its opening motion,
// illustrations and form heading are now this site's own.

export const CSS = ".lcx{--bg:#fcfcfc;--surface:#fff;--raised:#f7f7f7;--ink:#1a1a1a;--ink2:#4d4d4d;--mute:#4d4d4d;--line:#e6e6e6;--track:#f2f2f2;--accent:#006e9c;\n  --tile:linear-gradient(#fff,#f6f6f6);--tileEdge:inset 0 1px 0 #fff,0 0 0 1px #e6e6e6,0 1px 2px rgba(0,0,0,.06);\n  --well:inset 0 1px 2px rgba(0,0,0,.06),0 0 0 1px #e9e9e9;--shadow:0 0 0 1px rgba(0,0,0,.05),0 2px 8px rgba(0,0,0,.03),0 16px 48px -8px rgba(0,0,0,.08);\n  --out:cubic-bezier(.22,1,.36,1);color-scheme:light}html[data-theme=dark] .lcx{--bg:#0f0f0f;--surface:#171717;--raised:#1d1d1d;--ink:#f2f2f2;--ink2:#999999;--mute:#999999;--line:#262626;--track:#1f1f1f;--accent:#00b7fa;\n  --tile:linear-gradient(#1f1f1f,#191919);--tileEdge:inset 0 1px 0 rgba(255,255,255,.05),0 0 0 1px #262626,0 2px 6px rgba(0,0,0,.4);\n  --well:inset 0 1px 3px rgba(0,0,0,.6),0 0 0 1px #242424;--shadow:0 0 0 1px #262626,0 2px 8px rgba(0,0,0,.2),0 16px 48px -8px rgba(0,0,0,.4);color-scheme:dark}.lcx,.lcx *{box-sizing:border-box}.lcx html{margin:0;background:var(--bg);color:var(--ink);font-family:Inter Display,Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}.lcx button,.lcx input,.lcx textarea{font:inherit;color:inherit}.lcx button{cursor:pointer;background:none;border:0;padding:0}.lcx .av{width:48px;height:48px;border-radius:50%;background:var(--photo) center/cover;flex:none}.lcx .ctaw{position:relative;display:inline-flex}.lcx .cta{height:48px;display:inline-flex;align-items:center;gap:8px;padding:0 20px 0 16px;border-radius:999px;background:var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#007cb0);color:#fff;font:500 14px/20px Inter Display,Inter;letter-spacing:-.2px;transition:background-color .3s,box-shadow .3s,transform .3s var(--out)}.lcx .cta.sec{background:var(--track);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}.lcx .ci{display:grid;place-items:center;width:20px;height:20px;flex:none}.lcx .ci svg{width:20px;height:20px;overflow:visible;transform-origin:50% 50%;transition:transform .35s var(--out)}@media (hover:hover){.lcx .cta:hover .ci svg,.lcx .cta:focus-visible .ci svg{transform:rotate(-12deg)}.lcx .cta.sec:hover{background:var(--line)}.lcx .cta:not(.sec):hover{background:var(--token-db33a0d8-9299-4457-9b06-ef34f370e735,#006e9c);transform:translateY(-1px)}.lcx .cta:not(.sec):active{transform:translateY(0) scale(.97)}}@media (prefers-reduced-motion:reduce){.lcx .ci svg{transition:none}.lcx .cta:not(.sec):hover{transform:none}}.lcx .pop{position:fixed;z-index:40;top:104px;right:max(32px,calc((100vw - 1024px)/2 + 32px));width:440px;max-height:calc(100dvh - 136px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;\n  background:var(--surface);border-radius:28px;box-shadow:var(--shadow);transform-origin:0 0;visibility:hidden;pointer-events:none;will-change:transform;scrollbar-width:none}.lcx .pop.open{visibility:visible;pointer-events:auto}.lcx .pop::-webkit-scrollbar{display:none}.lcx .x{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:var(--ink2);flex:none;background:var(--tile);box-shadow:var(--tileEdge)}.lcx .x svg{width:16px;height:16px}.lcx .xdock{position:sticky;top:0;height:0;z-index:5}.lcx .xdock .x{position:absolute;top:16px;right:16px;margin:0}.lcx .hub .top,.lcx .head{padding-right:40px}.lcx .hub:has(.lan){padding-top:24px}.lcx .in{animation:lcx-in .45s var(--out) both}@keyframes lcx-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.lcx .ico{width:20px;height:20px;flex:none}.lcx .err{font:400 14px/20px Inter Display,Inter;color:#d14343;margin-top:4px}.lcx .send{height:48px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 24px;border-radius:999px;background:var(--ink);color:var(--surface);font:500 16px/24px Inter Display,Inter;letter-spacing:-.2px}.lcx .note{font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .note a{color:var(--ink2)}.lcx .chat{padding:24px}.lcx .chat .head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.lcx .me{max-width:330px;font:400 20px/30px Inter Display,Inter;letter-spacing:-.2px;margin:0 0 4px}.lcx .me.sec{color:var(--ink2);font-size:16px;line-height:24px}.lcx .thread{display:flex;flex-direction:column;gap:24px}.lcx .picks{display:flex;flex-wrap:wrap;gap:8px}.lcx .pick{height:40px;display:inline-flex;align-items:center;gap:8px;padding:0 16px 0 12px;border-radius:20px;background:var(--tile);box-shadow:var(--tileEdge);font:500 16px/24px Inter Display,Inter;color:var(--ink);transition:transform .25s var(--out)}.lcx .pick:hover{transform:translateY(-1px)}.lcx .you{align-self:flex-end;max-width:85%;background:var(--raised);border-radius:20px;padding:12px 16px;box-shadow:0 0 0 1px var(--line)}.lcx .you small{display:block;font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .you span{display:block;font:400 16px/24px Inter Display,Inter;white-space:pre-wrap;word-break:break-word}.lcx .comp{border-radius:20px;background:var(--raised);box-shadow:0 0 0 1px var(--line);overflow:hidden}.lcx .comp label{display:block;padding:16px 16px 0;font:500 16px/24px Inter Display,Inter}.lcx .comp input,.lcx .comp textarea{display:block;width:100%;border:0;outline:none;background:none;padding:8px 16px 16px;font:400 16px/24px Inter Display,Inter;resize:none}.lcx .comp input::placeholder,.lcx .comp textarea::placeholder{color:var(--mute)}.lcx .comp .ft{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 8px 8px 16px;border-top:1px solid var(--line)}.lcx .go{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:var(--surface);transition:opacity .2s}.lcx .go[disabled]{opacity:.25;cursor:default}.lcx .go svg{width:18px;height:18px}.lcx .dots{display:flex;gap:4px;padding:8px 0}.lcx .dots i{width:6px;height:6px;border-radius:50%;background:var(--mute);animation:lcx-dot 1s infinite}.lcx .dots i:nth-child(2){animation-delay:.15s}.lcx .dots i:nth-child(3){animation-delay:.3s}@keyframes lcx-dot{0%,60%,100%{opacity:.3}30%{opacity:1}}.lcx .redo{display:flex;justify-content:center;gap:8px;margin-top:16px}.lcx .redo button{height:40px;padding:0 16px;border-radius:20px;background:var(--tile);box-shadow:var(--tileEdge);font:500 16px/24px Inter Display,Inter;color:var(--ink2)}.lcx .card{padding:32px 24px 24px;text-align:center;position:relative}.lcx .card .x{position:absolute;top:16px;right:16px}.lcx .ring{width:88px;height:88px;margin:0 auto;border-radius:50%;padding:6px;background:var(--tile);box-shadow:var(--tileEdge)}.lcx .ring .av{width:76px;height:76px}.lcx .card h2{margin:16px 0 0;font:500 20px/28px Inter Display,Inter;letter-spacing:-.3px}.lcx .card .mail{font:400 16px/24px Inter Display,Inter;color:var(--ink2);text-decoration:none}.lcx .facts{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:16px 0 0}.lcx .fact{height:32px;padding:0 12px;border-radius:10px;display:inline-flex;align-items:center;gap:6px;font:400 14px/20px Inter Display,Inter;color:var(--ink2);box-shadow:var(--well)}.lcx .fact .dot{width:6px;height:6px;border-radius:50%;background:#2fb36b}.lcx .sub{margin:32px 0 12px;font:400 16px/24px Inter Display,Inter;color:var(--ink2)}.lcx .topics{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.lcx .topic{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 8px;border-radius:16px;background:var(--tile);box-shadow:var(--tileEdge);font:500 16px/24px Inter Display,Inter;transition:transform .25s var(--out),box-shadow .2s}.lcx .topic:hover{transform:translateY(-2px)}.lcx .topic[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--ink),var(--tileEdge)}.lcx .well{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;box-shadow:var(--well);color:var(--ink)}.lcx .form{text-align:left;display:grid;gap:12px;margin-top:24px}.lcx .form .lead{font:400 16px/24px Inter Display,Inter;color:var(--ink2);margin:0 0 4px}.lcx .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lcx .two.stk{grid-template-columns:1fr}.lcx .f input,.lcx .f textarea{width:100%;height:48px;border:0;border-radius:14px;padding:0 16px;background:var(--raised);box-shadow:inset 0 0 0 1px var(--line);font:400 16px/24px Inter Display,Inter;outline:none;transition:box-shadow .2s}.lcx .f textarea{height:104px;padding:12px 16px;resize:none;display:block}.lcx .f input:focus,.lcx .f textarea:focus{box-shadow:inset 0 0 0 1.5px var(--ink)}.lcx .f input::placeholder,.lcx .f textarea::placeholder{color:var(--mute)}.lcx .f.bad input,.lcx .f.bad textarea{box-shadow:inset 0 0 0 1.5px var(--danger)}.lcx .err:empty{display:none}.lcx .err{color:var(--danger)!important}.lcx{--danger:#c93a3a}html[data-theme=dark] .lcx{--danger:#f07070}.lcx .row{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:4px}.lcx .done{padding:24px 0 8px}.lcx .done h3{margin:0;font:500 20px/28px Inter Display,Inter}.lcx .done p{text-wrap:balance;margin:4px 0 0;color:var(--ink2);font:400 16px/24px Inter Display,Inter}.lcx .hub{padding:24px}.lcx .hub .top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.lcx .hub h2{margin:0;font:500 20px/28px Inter Display,Inter;letter-spacing:-.3px}.lcx .hub .top+.in{margin-top:12px}.lcx .hub .top p{margin:4px 0 0;color:var(--ink2);font:400 16px/24px Inter Display,Inter}.lcx .map{position:relative;height:328px;margin:16px 0 0;border-radius:20px;box-shadow:var(--well);overflow:hidden}.lcx .map svg.lines{position:absolute;inset:0;width:100%;height:100%}.lcx .map svg.lines circle{fill:none;stroke:var(--line);stroke-width:1}.lcx .map svg.lines line{stroke:var(--line);stroke-width:1.2;transition:stroke .25s}.lcx .map svg.lines line.hot{stroke:var(--ink)}.lcx .core{position:absolute;left:50%;top:50%;width:88px;height:88px;margin:-44px 0 0 -44px;border-radius:50%;padding:6px;background:var(--tile);box-shadow:var(--tileEdge)}.lcx .core .av{width:76px;height:76px}.lcx .node{position:absolute;width:144px;margin-left:-72px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;font:500 14px/20px Inter Display,Inter;color:var(--ink2);transition:transform .3s var(--out),color .2s}.lcx .node .t{width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:var(--tile);box-shadow:var(--tileEdge);color:var(--ink);transition:box-shadow .2s}.lcx .node:hover,.lcx .node:focus-visible{color:var(--ink);transform:translateY(-3px)}.lcx .node:hover .t{box-shadow:inset 0 0 0 1.5px var(--ink),var(--tileEdge)}.lcx .pair{display:flex;align-items:center;justify-content:center;margin:24px 0 8px}.lcx .pair .ring{margin:0;width:72px;height:72px;padding:5px}.lcx .pair .ring .av{width:62px;height:62px}.lcx .pair .t{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:var(--tile);box-shadow:var(--tileEdge);margin-left:-12px;position:relative}.lcx .pair .t svg{width:28px;height:28px}.lcx .hub .form{margin-top:16px;gap:16px}.lcx .hub .two{gap:16px}.lcx .hub .two.stk~.f textarea{height:88px}.lcx .hub .err{margin-top:8px}.lcx .hub .row{margin-top:0}.lcx .row.end{justify-content:flex-end}.lcx .seg{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:999px;background:var(--track);box-shadow:inset 0 0 0 1px var(--line)}.lcx .seg button{position:relative;z-index:1;height:40px;border:0;background:none;border-radius:999px;font:500 14px/20px Inter Display,Inter;color:var(--mute);cursor:pointer;transition:color .25s}.lcx .seg button[aria-selected=true]{color:var(--ink)}.lcx .seg button:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}.lcx .seg .th{position:absolute;top:4px;left:4px;width:calc(50% - 4px);height:40px;border-radius:999px;background:var(--surface);box-shadow:0 1px 2px rgba(0,0,0,.08),0 2px 8px rgba(0,0,0,.04);transition:transform .4s var(--out)}.lcx .seg .th.r{transform:translateX(100%)}html[data-theme=dark] .lcx .seg .th{background:#2a2a2a;box-shadow:none}.lcx .cal{display:flex;align-items:center;gap:16px;min-height:72px;padding:16px 24px;border-radius:16px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line)}html[data-theme=dark] .lcx .cal{background:#1f1f1f}.lcx .cal .ci3{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--track)}html[data-theme=dark] .lcx .cal .ci3{background:#2a2a2a}.lcx .cal .ci3 svg{width:20px;height:20px}.lcx .cal .ct{display:flex;flex-direction:column;gap:2px;text-align:left}.lcx .cal b{font:600 14px/20px Inter Display,Inter;letter-spacing:-.2px}.lcx .cal small{font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx a.send{text-decoration:none}.lcx .send svg{flex:none}.lcx .send.cta2{height:48px;padding:0 24px;border-radius:24px;background:#f2f2f2;color:#1a1a1a;font:500 16px/24px Inter Display,Inter;font-variation-settings:'opsz' 32;letter-spacing:-.16px;\n  box-shadow:inset 0 0 0 1px #e6e6e6,inset 0 0 0 30px rgba(255,255,255,0),inset 0 1px 0 rgba(255,255,255,0),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18);transition:background-color .2s ease,box-shadow .2s ease}html[data-theme=dark] .lcx .send.cta2{background:#1f1f1f;color:#f2f2f2;box-shadow:inset 0 0 0 1px #212121,inset 0 0 0 30px rgba(255,255,255,0),inset 0 1px 0 rgba(255,255,255,0),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18)}@media (hover:hover){.lcx .send.cta2:hover{background:#fff;box-shadow:inset 0 0 0 1px transparent,inset 0 0 0 30px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18)}html[data-theme=dark] .lcx .send.cta2:hover{background:#1a1a1a;box-shadow:inset 0 0 0 1px transparent,inset 0 0 0 30px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18)}}.lcx .send.cta2:focus-visible{outline:2px solid var(--ink);outline-offset:2px}.lcx .hub .form .hd{text-align:center;margin:8px 0 16px}.lcx .hub .form .ttl{margin:0;font:600 20px/28px Inter Display,Inter;letter-spacing:-.3px;color:var(--ink)}.lcx .hub .form .lead{font:400 16px/24px Inter Display,Inter;color:var(--ink2);margin:8px auto 0;max-width:344px;text-align:center;text-wrap:balance}.lcx .ill{--obj:#fff;--side:#f0f0f0;--shdA:#f0f0f0;--on:#fff;margin:0;display:flex;justify-content:center}html[data-theme=dark] .lcx .ill{--obj:#262626;--side:#1c1c1c;--shdA:#0d0d0d;--on:#0f0f0f}.lcx .ill svg{display:block;height:96px;width:auto;max-width:100%;overflow:visible;animation:lcx-illIn .6s var(--out) both}@keyframes lcx-illIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.lcx .ill :is(.o,.s,.k,.k2,.e,.f){stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.lcx .ill .o{fill:var(--obj)}.lcx .ill .s{fill:var(--side)}.lcx .ill .k,.lcx .ill .k2{fill:none}.lcx .ill .k2{opacity:.35}.lcx .ill .e{fill:var(--ink);stroke-width:2.5}.lcx .ill .f{fill:var(--side);stroke:none}.lcx .ill .ck{fill:none;stroke:var(--on);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.lcx .ill .tubeA,.lcx .ill .tubeB{fill:none;stroke:var(--ink);stroke-linecap:round;stroke-linejoin:round}.lcx .ill .tubeB{stroke:var(--obj)}.lcx .ill .ink{fill:var(--ink)}.lcx .ill .shdA{fill:var(--shdA)}.lcx .ill .steam path{animation:lcx-steam 2.4s ease-in-out infinite both}.lcx .ill .steam path:nth-child(2){animation-delay:.5s}.lcx .ill .steam path:nth-child(3){animation-delay:1s}@keyframes lcx-steam{0%{opacity:0;transform:translateY(6px)}35%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}.lcx .ill .bob{animation:lcx-bob 3s ease-in-out infinite}@keyframes lcx-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}.lcx .ill .dot{animation:lcx-dot 1.4s ease-in-out infinite}.lcx .ill .dot:nth-child(2){animation-delay:.2s}.lcx .ill .dot:nth-child(3){animation-delay:.4s}@keyframes lcx-dot{0%,60%,100%{opacity:.25}30%{opacity:1}}.lcx .ill .tw{transform-box:fill-box;transform-origin:center;animation:lcx-tw 2.6s ease-in-out infinite}@keyframes lcx-tw{0%,100%{transform:scale(.7);opacity:.4}50%{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.lcx .ill svg,.lcx .ill .steam path,.lcx .ill .bob,.lcx .ill .dot,.lcx .ill .tw{animation:none}}.lcx .back{height:40px;display:inline-flex;align-items:center;gap:4px;margin-left:-5px;color:var(--ink2);font:500 16px/24px Inter Display,Inter;transition:color .2s}@media (hover:hover){.lcx .back:hover{color:var(--ink)}}.lcx .back:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:8px}.lcx .hub .xr{display:flex;justify-content:flex-end;margin-bottom:-24px;position:relative;z-index:2}.lcx .who{text-align:center}.lcx .who .ring{width:88px;height:88px}.lcx .who h2{margin:16px 0 0}.lcx .who p{margin:4px 0 0;color:var(--ink2);font:400 16px/24px Inter Display,Inter}.lcx .ol{display:grid;gap:8px;margin-top:24px}.lcx .orow{display:flex;align-items:center;gap:16px;padding:12px 16px 12px 12px;border-radius:18px;background:var(--tile);box-shadow:var(--tileEdge);text-align:left;transition:transform .25s var(--out),box-shadow .2s}.lcx .orow:hover{transform:translateY(-2px)}.lcx .orow .tx{flex:1;min-width:0}.lcx .orow b{display:block;font:500 16px/24px Inter Display,Inter}.lcx .orow small{display:block;font:400 14px/20px Inter Display,Inter;color:var(--ink2)}.lcx .orow .chev{color:var(--mute);transition:transform .25s var(--out)}.lcx .orow:hover .chev{transform:translateX(3px);color:var(--ink)}.lcx .orow .well{flex:none}.lcx .beam{position:relative;height:240px}.lcx .beam::before{content:\"\";position:absolute;left:50%;top:0;width:76%;height:164px;transform:translateX(-50%);clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);background:linear-gradient(color-mix(in srgb,var(--ink) 7%,transparent),color-mix(in srgb,var(--ink) 1%,transparent))}.lcx .brow{position:absolute;left:0;right:0;top:152px;display:flex;justify-content:center;gap:16px}.lcx .bt{width:104px;display:flex;flex-direction:column;align-items:center;gap:8px;font:500 14px/20px Inter Display,Inter;color:var(--ink2);text-align:center;transition:transform .3s var(--out),color .2s}.lcx .bt .t{width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:var(--tile);box-shadow:var(--tileEdge);color:var(--ink);transition:box-shadow .2s}.lcx .bt:hover{transform:translateY(-3px);color:var(--ink)}.lcx .bt:hover .t{box-shadow:inset 0 0 0 1.5px var(--ink),var(--tileEdge)}.lcx .fan{position:relative;height:168px;margin-top:24px}.lcx .fc{position:absolute;top:0;left:50%;width:128px;height:144px;margin-left:-64px;padding:16px;border-radius:20px;background:var(--tile);box-shadow:var(--tileEdge),0 12px 24px -12px rgba(0,0,0,.3);display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;text-align:left;transition:transform .45s cubic-bezier(.34,1.3,.64,1)}.lcx .fc b{font:500 16px/24px Inter Display,Inter}.lcx .fc small{display:none}.lcx .fc:nth-child(1){transform:translateX(-118px) translateY(12px) rotate(-7deg)}.lcx .fc:nth-child(2){z-index:1}.lcx .fc:nth-child(3){transform:translateX(118px) translateY(12px) rotate(7deg)}.lcx .fan .fc:hover{z-index:3}.lcx .fan .fc:nth-child(1):hover{transform:translateX(-122px) translateY(-4px) rotate(-2deg) scale(1.05)}.lcx .fan .fc:nth-child(2):hover{transform:translateY(-10px) scale(1.05)}.lcx .fan .fc:nth-child(3):hover{transform:translateX(122px) translateY(-4px) rotate(2deg) scale(1.05)}.lcx .bwrap{display:flex;justify-content:center;margin-top:32px}.lcx .badge{display:inline-flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;background:var(--tile);box-shadow:var(--tileEdge);text-align:left}.lcx .badge .av{width:36px;height:36px}.lcx .badge b{display:block;font:500 14px/20px Inter Display,Inter}.lcx .badge small{display:block;font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .opts{margin:32px 0 8px}.lcx .opts.cols{display:flex;justify-content:center;gap:16px}.lcx .opts.cols .op{width:120px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.lcx .opts.rows{display:grid;gap:16px}.lcx .opts.rows .op{display:flex;align-items:center;gap:16px;text-align:left}.lcx .op .t{width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:var(--tile);box-shadow:var(--tileEdge);color:var(--ink);flex:none;transition:box-shadow .2s,transform .3s var(--out)}.lcx .op b{display:block;font:500 14px/20px Inter Display,Inter;color:var(--ink)}.lcx .op small{display:block;margin-top:2px;font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .op:hover .t{box-shadow:inset 0 0 0 1.5px var(--ink),var(--tileEdge);transform:translateY(-3px)}.lcx .tix{margin:32px 0 8px;display:grid;gap:12px}.lcx .tix.cols{grid-template-columns:repeat(3,1fr)}.lcx .tk{--holo:linear-gradient(115deg,#ddd3ff 0%,#f4d8f3 24%,#d4e4ff 48%,#e8dbff 72%,#d9ecff 100%);\n  position:relative;display:flex;color:#16161a;text-align:left;border-radius:14px;background:var(--holo);background-size:220% 100%;background-position:0% 0;\n  box-shadow:inset 0 0 0 1px rgba(255,255,255,.75),inset 0 1px 0 #fff,0 8px 20px -10px rgba(120,100,200,.45);\n  transition:transform .35s var(--out),background-position .9s var(--out),box-shadow .3s;animation:lcx-tkin .5s var(--out) both;animation-delay:calc(var(--d) + 80ms)}html[data-theme=dark] .lcx .tk{box-shadow:inset 0 0 0 1px rgba(255,255,255,.6),0 0 24px -6px rgba(190,170,255,.35)}@keyframes lcx-tkin{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}.lcx .tk::after{content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:250% 100%;background-position:120% 0;transition:background-position .9s var(--out)}@media (hover:hover){.lcx .tk:hover{transform:translateY(-3px);background-position:100% 0}.lcx .tk:hover::after{background-position:-20% 0}}.lcx .tk .main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;padding:12px 14px}.lcx .tk .eb{display:block;color:rgba(22,22,26,.55);margin-bottom:6px}.lcx .tk .eb svg{width:16px;height:16px}.lcx .tk b{font:600 16px/24px Inter Display,Inter;letter-spacing:-.3px}.lcx .tk small{font:400 14px/20px Inter Display,Inter;color:rgba(22,22,26,.62)}.lcx .tk .stub{position:relative;display:grid;place-items:center;color:rgba(22,22,26,.7)}.lcx .tix.rows .tk{-webkit-mask:radial-gradient(circle 7px at calc(100% - 56px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 7px at calc(100% - 56px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 7px at calc(100% - 56px) 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 7px at calc(100% - 56px) 100%,#0000 98%,#000) bottom/100% 51% no-repeat}.lcx .tix.rows .tk .stub{width:56px;border-left:1.5px dashed rgba(22,22,26,.18);margin:10px 0}.lcx .tix.rows .tk .chev{color:inherit}.lcx .tix.cols .tk{flex-direction:column;-webkit-mask:radial-gradient(circle 7px at 0 88px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 88px,#0000 98%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 7px at 0 88px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 88px,#0000 98%,#000) right/51% 100% no-repeat}.lcx .tix.cols .tk .main{flex:none;height:88px;padding:12px 14px 10px;justify-content:flex-start}.lcx .tix.cols .tk .main b{font-size:16px;line-height:24px}.lcx .tix.cols .tk .stub{place-items:start;padding:10px 14px 14px;border-top:1.5px dashed rgba(22,22,26,.18);margin:0 10px;padding-left:4px;padding-right:4px}.lcx .tix.cols .tk .stub small{font-size:14px;line-height:20px}@media (prefers-reduced-motion:reduce){.lcx .tk{animation:none}}.lcx .xr.abs{position:absolute;top:16px;right:16px;margin:0}.lcx .hub:has(.lan){position:relative;padding-top:0}.lcx .lan{display:flex;justify-content:center;height:228px;margin:0 -24px;overflow:visible}.lcx .sw{position:relative;width:148px;transform-origin:50% 0;will-change:transform;cursor:grab;touch-action:none}.lcx .sw:active{cursor:grabbing}.lcx .strap{position:absolute;left:50%;top:0;width:18px;height:72px;margin-left:-9px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 4px),var(--accent);opacity:.95;border-radius:0 0 2px 2px}.lcx .strap{background:linear-gradient(90deg,transparent 0 3px,rgba(255,255,255,.25) 3px 4px,transparent 4px 14px,rgba(255,255,255,.25) 14px 15px,transparent 15px),var(--accent)}.lcx .clip{position:absolute;left:50%;top:66px;width:26px;height:18px;margin-left:-13px;border-radius:5px;background:linear-gradient(#d9d9de,#a9a9b0);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(0,0,0,.3)}.lcx .idc{position:absolute;top:80px;left:0;width:148px;padding:20px 12px 14px;border-radius:14px;background:var(--surface);box-shadow:0 0 0 1px var(--line),0 18px 30px -14px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;text-align:center;user-select:none}html[data-theme=dark] .lcx .idc{background:#202020;box-shadow:0 0 0 1px #2c2c2c,0 18px 30px -12px rgba(0,0,0,.8)}.lcx .idc .slot{position:absolute;top:7px;left:50%;width:30px;height:6px;margin-left:-15px;border-radius:3px;background:var(--bg);box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}.lcx .idc .av{width:52px;height:52px;margin-top:6px;box-shadow:0 0 0 3px var(--surface),0 0 0 4px var(--line)}.lcx .idc b{margin-top:10px;font:600 14px/20px Inter Display,Inter;letter-spacing:-.2px}.lcx .idc small{font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .bhead2{text-align:center;margin-top:8px}.lcx .bhead2 h2{margin:0;font:600 20px/28px Inter Display,Inter;letter-spacing:-.3px}.lcx .bhead2 p{text-wrap:balance;margin:4px 0 0;color:var(--ink2);font:400 16px/24px Inter Display,Inter}.lcx .cr{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:28px 0 4px}.lcx .ci2{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;color:var(--ink)}.lcx .ci2>small{font:400 14px/20px Inter Display,Inter;color:var(--mute);max-width:120px}.lcx .ci2 .face{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:100%;transition:transform .35s var(--out),box-shadow .2s}.lcx .ci2 .face b{font:600 14px/20px Inter Display,Inter;letter-spacing:-.2px}.lcx .ci2 .ic2 svg{width:24px;height:24px}.lcx .ci2{animation:lcx-in .5s var(--out) both;animation-delay:calc(var(--n) * 70ms + 160ms)}.lcx .stamp .face{height:116px;padding:5px;background:#fbf7ef;color:#2a2620;\n  -webkit-mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle 3.5px,#0000 96%,#000) -5px -5px/10px 10px;-webkit-mask-composite:source-over;\n  mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle 3.5px,#0000 96%,#000) -5px -5px/10px 10px;mask-composite:add}.lcx .stamp .ci2{filter:drop-shadow(0 6px 8px rgba(0,0,0,.16))}.lcx .stamp .face::before{content:\"\";position:absolute;inset:10px;border-radius:2px;background:var(--tint);opacity:.9}.lcx .stamp .ci2:nth-child(1) .face{--tint:#dbe8f7;transform:rotate(-3deg)}.lcx .stamp .ci2:nth-child(2) .face{--tint:#f6e3d3;transform:rotate(2deg)}.lcx .stamp .ci2:nth-child(3) .face{--tint:#e2efdc;transform:rotate(-1.5deg)}.lcx .stamp .face>*{position:relative}.lcx .stamp .pm{position:absolute;right:-6px;top:6px;width:64px;fill:none;stroke:#2a2620;stroke-width:1.4;opacity:0;transform:translateX(10px);transition:opacity .3s,transform .4s var(--out)}@media (hover:hover){.lcx .stamp .ci2:hover .face{transform:translateY(-4px) rotate(0)}.lcx .stamp .ci2:hover .pm{opacity:.55;transform:none}}.lcx .key .face{height:104px;border-radius:18px;background:linear-gradient(#fff,#f1f1f3);box-shadow:inset 0 1px 0 #fff,0 0 0 1px #dcdce0,0 6px 0 #d4d4da,0 10px 16px -6px rgba(0,0,0,.25);transform:translateY(-6px)}html[data-theme=dark] .lcx .key .face{background:linear-gradient(#2a2a2c,#222224);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px #333,0 6px 0 #121213,0 10px 16px -6px rgba(0,0,0,.8)}.lcx .key .face::before{content:\"\";position:absolute;inset:8px 10px 14px;border-radius:12px;background:linear-gradient(rgba(0,0,0,.03),transparent);pointer-events:none}@media (hover:hover){.lcx .key .ci2:hover .face{transform:translateY(-4px)}}.lcx .key .ci2:active .face{transform:translateY(0);box-shadow:inset 0 1px 0 #fff,0 0 0 1px #dcdce0,0 0 0 #d4d4da,0 2px 4px rgba(0,0,0,.2);transition-duration:.08s}html[data-theme=dark] .lcx .key .ci2:active .face{box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px #333,0 0 0 #121213,0 2px 4px rgba(0,0,0,.6)}.lcx .sticker .face{height:108px;border-radius:22px;background:var(--tint);color:#1b1b1f;box-shadow:0 0 0 5px #fff,0 8px 18px -6px rgba(0,0,0,.35);overflow:hidden}.lcx .sticker .ci2:nth-child(1) .face{--tint:#ffd8a8;transform:rotate(-5deg)}.lcx .sticker .ci2:nth-child(2) .face{--tint:#c9e7ff;transform:rotate(3deg)}.lcx .sticker .ci2:nth-child(3) .face{--tint:#d9f2c4;transform:rotate(-2deg)}.lcx .sticker .face::after{content:\"\";position:absolute;right:0;bottom:0;width:0;height:0;background:linear-gradient(315deg,transparent 50%,#f4f4f4 50%,#fff 75%);box-shadow:-2px -2px 6px rgba(0,0,0,.18);border-top-left-radius:8px;transition:width .35s var(--out),height .35s var(--out)}@media (hover:hover){.lcx .sticker .ci2:hover .face{transform:translateY(-4px) rotate(0) scale(1.03)}.lcx .sticker .ci2:hover .face::after{width:28px;height:28px}}.lcx .tag{margin-top:20px;padding-top:20px}.lcx .tag .rail{position:absolute;left:8px;right:8px;top:0;height:2px;border-radius:1px;background:var(--line)}.lcx .tag .ci2{transform-origin:50% -20px;animation:none}.lcx .tag .face{height:112px;margin-top:0;padding-top:16px;background:#f3e6cf;color:#2a2318;border-radius:6px 6px 12px 12px;clip-path:polygon(18% 0,82% 0,100% 16%,100% 100%,0 100%,0 16%);box-shadow:none}html[data-theme=dark] .lcx .tag .face{background:#e8d8b8}.lcx .tag .face::before{content:\"\";position:absolute;top:9px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:var(--surface);box-shadow:0 0 0 2px #c9b48c}.lcx .tag .face::after{content:\"\";position:absolute;left:50%;top:-20px;width:1px;height:29px;background:var(--mute)}.lcx .tag .ci2 .face{overflow:visible}.lcx .tag .ci2{position:relative}.lcx .tag .ci2::before{content:\"\";position:absolute;left:50%;top:-20px;width:1.2px;height:30px;background:var(--mute);z-index:1}.lcx .lan.b-polaroid{height:auto;padding:40px 0 24px}.lcx .snap{width:124px;padding:6px 6px 12px;background:#fff;color:var(--ink);border-radius:10px;text-align:center;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 24px -8px rgba(0,0,0,.10);transform:rotate(-3deg);transition:transform .4s var(--out),box-shadow .4s var(--out);animation:lcx-snap .55s var(--out) both .05s}html[data-theme=dark] .lcx .snap{background:#1a1a1a;box-shadow:inset 0 0 0 1px #262626,0 1px 2px rgba(0,0,0,.3),0 10px 24px -8px rgba(0,0,0,.6)}.lcx .snap .ph{display:block;width:100%;aspect-ratio:4/5;border-radius:4px;background:color-mix(in srgb,var(--ink) 8%,#fff) var(--photo) 50% 30%/cover}html[data-theme=dark] .lcx .snap .ph{background-color:#262626}.lcx .snap b{display:block;margin-top:8px;font:600 14px/20px Inter Display,Inter;letter-spacing:-.2px}.lcx .snap small{display:block;font:400 14px/20px Inter Display,Inter;color:var(--mute)}@media (hover:hover){.lcx .snap:hover{transform:translateY(-10px) rotate(0) scale(1.045);box-shadow:0 2px 4px rgba(0,0,0,.05),0 22px 40px -12px rgba(0,0,0,.18)}html[data-theme=dark] .lcx .snap:hover{box-shadow:inset 0 0 0 1px #262626,0 2px 4px rgba(0,0,0,.3),0 22px 40px -12px rgba(0,0,0,.7)}}@keyframes lcx-snap{from{opacity:0;transform:translateY(-10px) rotate(-8deg) scale(.96)}to{opacity:1;transform:rotate(-3deg)}}.lcx .box .face{height:104px;border-radius:16px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);transition:background-color .2s,box-shadow .2s,transform .15s}html[data-theme=dark] .lcx .box .face{background:#1f1f1f}@media (hover:hover){.lcx .box .ci2:hover .face{background:var(--track);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 25%,transparent)}}.lcx .box .ci2:active .face{transform:scale(.98)}.lcx .cr.row{grid-template-columns:1fr;gap:8px;margin-top:32px}.lcx .row .ci2{align-items:stretch;text-align:left}.lcx .row .face{flex-direction:row;justify-content:flex-start;gap:16px;min-height:72px;padding:16px 24px;border-radius:16px;background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);transition:background-color .2s,box-shadow .2s,transform .15s}html[data-theme=dark] .lcx .row .face{background:#1f1f1f}.lcx .row .ic2{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--track)}.lcx .row .ic2 svg{width:20px;height:20px}.lcx .noic .ic2{display:none}.lcx .row .chev{margin-right:-5.5px}.lcx .row .tx{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0}.lcx .row .tx small{text-wrap:balance;font:400 14px/20px Inter Display,Inter;color:var(--mute)}.lcx .row .chev{flex:none;width:16px;height:16px;fill:none;stroke:var(--mute);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s var(--out)}@media (hover:hover){.lcx .row .ci2:hover .face{background:var(--track);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 25%,transparent)}.lcx .row .ci2:hover .chev{transform:translateX(3px)}}html[data-theme=dark] .lcx .row .ic2{background:#2a2a2a}@media (hover:hover){.lcx .row .ci2:hover .ic2{background:var(--surface)}html[data-theme=dark] .lcx .row .ci2:hover .ic2{background:#333}}.lcx .row .ci2:active .face{transform:scale(.99)}.lcx .lan.b-nail,.lcx .lan.b-pin,.lcx .lan.b-ring,.lcx .lan.b-spring{position:relative}.lcx .b-nail .nail{position:absolute;left:50%;top:22px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#eee,#8a8a90);box-shadow:0 1px 2px rgba(0,0,0,.4);z-index:2}.lcx .b-nail .sw{margin-top:27px}.lcx .b-nail .str{position:absolute;left:0;top:0;width:148px;height:60px;overflow:visible}.lcx .b-nail .str path{fill:none;stroke:var(--mute);stroke-width:1.2}.lcx .b-nail .idc{top:56px}.lcx .lan.b-nail{height:236px}.lcx .b-pin .sw{margin-top:20px}.lcx .b-pin .idc.pol{top:0;padding:22px 12px 18px;border-radius:4px;background:#fdfdfb;color:#1a1a1a}html[data-theme=dark] .lcx .b-pin .idc.pol{background:#ececea;color:#1a1a1a}.lcx .b-pin .idc.pol small{color:#777}.lcx .b-pin .pin{position:absolute;left:50%;top:-8px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9b8f,#e0473a 60%,#a92a20);box-shadow:0 3px 4px rgba(0,0,0,.35)}.lcx .b-pin .pin i{position:absolute;left:5px;top:4px;width:5px;height:4px;border-radius:50%;background:rgba(255,255,255,.7)}.lcx .lan.b-pin{height:196px}.lcx .b-ring .hook{position:absolute;left:50%;top:0;width:14px;height:30px;margin-left:-7px;border:3px solid #a6a6ad;border-top:0;border-radius:0 0 8px 8px;z-index:2}.lcx .b-ring .sw{margin-top:22px;width:136px}.lcx .b-ring .ringm{position:absolute;left:50%;top:0;width:26px;height:26px;margin-left:-13px;border-radius:50%;border:3px solid #b9b9c0;box-shadow:inset 0 1px 1px rgba(0,0,0,.25),0 1px 0 rgba(255,255,255,.5)}.lcx .b-ring .idc.rnd{top:20px;left:0;width:136px;height:136px;border-radius:50%;padding:16px 10px 10px;justify-content:center}.lcx .b-ring .idc.rnd .av{width:48px;height:48px;margin-top:0}.lcx .b-ring .idc.rnd b{margin-top:6px;font-size:14px;line-height:20px}.lcx .b-ring .idc.rnd small{font-size:14px;line-height:20px}.lcx .b-ring .idc.rnd::before{content:\"\";position:absolute;top:6px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:var(--bg);box-shadow:inset 0 1px 2px rgba(0,0,0,.3)}.lcx .lan.b-ring{height:200px}.lcx .b-spring .sw{transform-origin:50% 0}.lcx .b-spring .coil{position:absolute;left:50%;top:0;width:24px;height:80px;margin-left:-12px;overflow:visible;transform-origin:50% 0}.lcx .b-spring .coil path{fill:none;stroke:#a6a6ad;stroke-width:1.6;stroke-linejoin:round}.lcx .b-spring .idc{top:78px}.lcx .lan.b-spring{height:236px}@media (max-width:599.98px){.lcx .cr{gap:8px}.lcx .ci2>small{display:none}.lcx .stamp .face,.lcx .sticker .face,.lcx .key .face,.lcx .tag .face{height:96px}}.lcx .sp{display:flex;gap:12px;align-items:flex-end;margin-top:8px}.lcx .sp .ring{width:56px;height:56px;padding:4px;margin:0;flex:none}.lcx .sp .ring .av{width:48px;height:48px}.lcx .bub{background:var(--raised);box-shadow:0 0 0 1px var(--line);border-radius:20px 20px 20px 6px;padding:12px 16px}.lcx .bub b{display:block;font:500 16px/24px Inter Display,Inter}.lcx .bub span{display:block;font:400 16px/24px Inter Display,Inter;color:var(--ink2)}.lcx .reps{display:flex;flex-direction:column;align-items:flex-end;gap:8px;margin-top:24px}.lcx .rep{height:44px;display:inline-flex;align-items:center;gap:8px;padding:0 18px 0 14px;border-radius:22px 22px 6px 22px;background:var(--tile);box-shadow:var(--tileEdge);font:500 16px/24px Inter Display,Inter;transition:transform .25s var(--out),box-shadow .2s}.lcx .rep:hover{transform:translateX(-3px);box-shadow:inset 0 0 0 1.5px var(--ink),var(--tileEdge)}@media (max-width:599.98px){.lcx .bt{width:88px}.lcx .brow{gap:8px}.lcx .fc{width:104px;height:128px;margin-left:-52px;padding:12px}.lcx .fc b{font-size:16px;line-height:24px}.lcx .fc:nth-child(1){transform:translateX(-96px) translateY(10px) rotate(-7deg)}.lcx .fc:nth-child(3){transform:translateX(96px) translateY(10px) rotate(7deg)}}@media (max-width:599.98px){.lcx .tix.cols{grid-template-columns:1fr;gap:8px}.lcx .tix.cols .tk{flex-direction:row;-webkit-mask:none;mask:none}.lcx .tix.cols .tk .main{height:auto;flex:1}.lcx .tix.cols .tk .eb{position:static;margin-bottom:6px}.lcx .tix.cols .tk .stub{border-top:0;border-left:1.5px dashed rgba(22,22,26,.18);margin:10px 0;width:44%;padding:0 14px}.lcx .pop{left:16px;right:16px;width:auto;top:88px;max-height:calc(100dvh - 104px)}.lcx .two{grid-template-columns:1fr}.lcx .row{flex-direction:column;align-items:stretch}.lcx .row .send{width:100%}}@media (prefers-reduced-motion:reduce){.lcx,.lcx *{animation-duration:.01ms!important;transition-duration:.01ms!important}}.lcx .lan.b-polaroid{position:relative}.lcx .pdots{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0;transition:opacity .6s ease}.lcx .pdots.on{opacity:1}.lcx .lan .tilt{position:relative;z-index:1;transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));will-change:transform}.lcx .snap{position:relative}.lcx .snap::after{content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:var(--go,0);\n  background:radial-gradient(circle at var(--gx,50%) var(--gy,30%),rgba(255,255,255,.5),rgba(255,255,255,0) 55%);mix-blend-mode:soft-light}.lcx .done{position:relative}.lcx .burst{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.lcx .done{text-align:center}.lcx .done .ill{margin-bottom:16px}.lcx .ill .ckpop{transform-box:fill-box;transform-origin:50% 100%;animation:lcx-ckPop .6s cubic-bezier(.34,1.56,.64,1) .2s both}@keyframes lcx-ckPop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.lcx .ill .ckpop{animation:none}}.lcx{color:var(--ink);font-family:Inter Display,Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;line-height:normal;text-align:left}.lcx .cta{white-space:nowrap;flex:none}.lcx .cta.ico1{width:48px;padding:0;gap:0;justify-content:center}.lcx .cta.ico1 .cl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.lcx .pop:focus{outline:none}.lcx .send[disabled]{opacity:.6;cursor:default}.lcx .row .err.snd{margin:0}.lcx .pop{z-index:1000}@media (prefers-color-scheme:dark){html:not([data-theme]) .lcx{--bg:#0f0f0f;--surface:#171717;--raised:#1d1d1d;--ink:#f2f2f2;--ink2:#999999;--mute:#999999;--line:#262626;--track:#1f1f1f;--accent:#00b7fa;\n  --tile:linear-gradient(#1f1f1f,#191919);--tileEdge:inset 0 1px 0 rgba(255,255,255,.05),0 0 0 1px #262626,0 2px 6px rgba(0,0,0,.4);\n  --well:inset 0 1px 3px rgba(0,0,0,.6),0 0 0 1px #242424;--shadow:0 0 0 1px #262626,0 2px 8px rgba(0,0,0,.2),0 16px 48px -8px rgba(0,0,0,.4);color-scheme:dark}html:not([data-theme]) .lcx{--danger:#f07070}html:not([data-theme]) .lcx .seg .th{background:#2a2a2a;box-shadow:none}html:not([data-theme]) .lcx .cal{background:#1f1f1f}html:not([data-theme]) .lcx .cal .ci3{background:#2a2a2a}html:not([data-theme]) .lcx .send.cta2{background:#1f1f1f;color:#f2f2f2;box-shadow:inset 0 0 0 1px #212121,inset 0 0 0 30px rgba(255,255,255,0),inset 0 1px 0 rgba(255,255,255,0),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18)}html:not([data-theme]) .lcx .send.cta2:hover{background:#1a1a1a;box-shadow:inset 0 0 0 1px transparent,inset 0 0 0 30px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18)}html:not([data-theme]) .lcx .ill{--obj:#1f1f1f;--shdA:#0a0a0a}html:not([data-theme]) .lcx .tk{box-shadow:inset 0 0 0 1px rgba(255,255,255,.6),0 0 24px -6px rgba(190,170,255,.35)}html:not([data-theme]) .lcx .idc{background:#202020;box-shadow:0 0 0 1px #2c2c2c,0 18px 30px -12px rgba(0,0,0,.8)}html:not([data-theme]) .lcx .key .face{background:linear-gradient(#2a2a2c,#222224);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px #333,0 6px 0 #121213,0 10px 16px -6px rgba(0,0,0,.8)}html:not([data-theme]) .lcx .key .ci2:active .face{box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 0 1px #333,0 0 0 #121213,0 2px 4px rgba(0,0,0,.6)}html:not([data-theme]) .lcx .tag .face{background:#e8d8b8}html:not([data-theme]) .lcx .snap{background:#1a1a1a;box-shadow:inset 0 0 0 1px #262626,0 1px 2px rgba(0,0,0,.3),0 10px 24px -8px rgba(0,0,0,.6)}html:not([data-theme]) .lcx .snap .ph{background-color:#262626}html:not([data-theme]) .lcx .snap:hover{box-shadow:inset 0 0 0 1px #262626,0 2px 4px rgba(0,0,0,.3),0 22px 40px -12px rgba(0,0,0,.7)}html:not([data-theme]) .lcx .box .face{background:#1f1f1f}html:not([data-theme]) .lcx .row .face{background:#1f1f1f}html:not([data-theme]) .lcx .row .ic2{background:#2a2a2a}html:not([data-theme]) .lcx .row .ci2:hover .ic2{background:#333}html:not([data-theme]) .lcx .b-pin .idc.pol{background:#ececea;color:#1a1a1a}}"

export const CRIT = ".lcx{--bg:#fcfcfc;--surface:#fff;--raised:#f7f7f7;--ink:#1a1a1a;--ink2:#4d4d4d;--mute:#4d4d4d;--line:#e6e6e6;--track:#f2f2f2;--accent:#006e9c;\n  --tile:linear-gradient(#fff,#f6f6f6);--tileEdge:inset 0 1px 0 #fff,0 0 0 1px #e6e6e6,0 1px 2px rgba(0,0,0,.06);\n  --well:inset 0 1px 2px rgba(0,0,0,.06),0 0 0 1px #e9e9e9;--shadow:0 0 0 1px rgba(0,0,0,.05),0 2px 8px rgba(0,0,0,.03),0 16px 48px -8px rgba(0,0,0,.08);\n  --out:cubic-bezier(.22,1,.36,1);color-scheme:light}html[data-theme=dark] .lcx{--bg:#0f0f0f;--surface:#171717;--raised:#1d1d1d;--ink:#f2f2f2;--ink2:#999999;--mute:#999999;--line:#262626;--track:#1f1f1f;--accent:#00b7fa;\n  --tile:linear-gradient(#1f1f1f,#191919);--tileEdge:inset 0 1px 0 rgba(255,255,255,.05),0 0 0 1px #262626,0 2px 6px rgba(0,0,0,.4);\n  --well:inset 0 1px 3px rgba(0,0,0,.6),0 0 0 1px #242424;--shadow:0 0 0 1px #262626,0 2px 8px rgba(0,0,0,.2),0 16px 48px -8px rgba(0,0,0,.4);color-scheme:dark}.lcx,.lcx *{box-sizing:border-box}.lcx button,.lcx input,.lcx textarea{font:inherit;color:inherit}.lcx button{cursor:pointer;background:none;border:0;padding:0}.lcx .ctaw{position:relative;display:inline-flex}.lcx .cta{height:48px;display:inline-flex;align-items:center;gap:8px;padding:0 20px 0 16px;border-radius:999px;background:var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#007cb0);color:#fff;font:500 14px/20px Inter Display,Inter;letter-spacing:-.2px;transition:background-color .3s,box-shadow .3s,transform .3s var(--out)}.lcx .cta.sec{background:var(--track);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}.lcx .ci{display:grid;place-items:center;width:20px;height:20px;flex:none}.lcx .ci svg{width:20px;height:20px;overflow:visible;transform-origin:50% 50%;transition:transform .35s var(--out)}@media (hover:hover){.lcx .cta:hover .ci svg,.lcx .cta:focus-visible .ci svg{transform:rotate(-12deg)}.lcx .cta.sec:hover{background:var(--line)}.lcx .cta:not(.sec):hover{background:var(--token-db33a0d8-9299-4457-9b06-ef34f370e735,#006e9c);transform:translateY(-1px)}.lcx .cta:not(.sec):active{transform:translateY(0) scale(.97)}}@media (prefers-reduced-motion:reduce){.lcx .ci svg{transition:none}.lcx .cta:not(.sec):hover{transform:none}}.lcx{--danger:#c93a3a}html[data-theme=dark] .lcx{--danger:#f07070}@media (prefers-reduced-motion:reduce){.lcx,.lcx *{animation-duration:.01ms!important;transition-duration:.01ms!important}}.lcx{color:var(--ink);font-family:Inter Display,Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;line-height:normal;text-align:left}.lcx .cta{white-space:nowrap;flex:none}.lcx .cta.ico1{width:48px;padding:0;gap:0;justify-content:center}.lcx .cta.ico1 .cl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}@media (prefers-color-scheme:dark){html:not([data-theme]) .lcx{--bg:#0f0f0f;--surface:#171717;--raised:#1d1d1d;--ink:#f2f2f2;--ink2:#999999;--mute:#999999;--line:#262626;--track:#1f1f1f;--accent:#00b7fa;\n  --tile:linear-gradient(#1f1f1f,#191919);--tileEdge:inset 0 1px 0 rgba(255,255,255,.05),0 0 0 1px #262626,0 2px 6px rgba(0,0,0,.4);\n  --well:inset 0 1px 3px rgba(0,0,0,.6),0 0 0 1px #242424;--shadow:0 0 0 1px #262626,0 2px 8px rgba(0,0,0,.2),0 16px 48px -8px rgba(0,0,0,.4);color-scheme:dark}html:not([data-theme]) .lcx{--danger:#f07070}}"

// the header button turns into a round icon-only button on phones, like the live phone header
export const PHONE_CSS = "@media (max-width:479.98px){.lcx .cta.rsp{width:48px;padding:0;gap:0;justify-content:center}.lcx .cta.rsp .cl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}"

export function mountLC(host, layer, opts) {
const q=new URLSearchParams('')
const isDk=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
const OFF=[],on=(t,e,f,o)=>{t.addEventListener(e,f,o);OFF.push(()=>t.removeEventListener(e,f,o))}
const OPT='hub'

/* his existing copy (ConnectCTA defaults); nothing new except where marked DRAFT */
const T={
  title:'Let’s connect',sub:'Pick what fits and I’ll take it from there.',email:'domenico.loia@icloud.com',
  job:{title:'A job',short:'Hiring a product designer? Tell me about the role.',lead:'Curious what we could build together? Tell me about the role.',ph:'The company, the role, the team…'},
  coffee:{title:'A coffee',short:'In Zürich or over a video call.',lead:'In Zürich or over a video call.',ph:'When and where works for you?'},
  chat:{title:'Let’s talk about design',short:'Write me a message and we will go from there.',lead:'Write me a message and we will go from there.',ph:'What would you like to talk about?'},
  name:'Name',namePh:'Your name',mail:'Email',mailPh:'you@example.com',msg:'Message',send:'Send',back:'All options',
  note:'Goes straight to my inbox.',thanks:'Thanks, {name}.',sent:'Your message is on its way. I’ll reply to {email}.',
  err:{name:'Add your name.',email:'Add an email so I can reply.',msg:'Write a short message.'},
  redo:'Start over' /* DRAFT */
}
for(const k in opts.T){const v=opts.T[k];if(v&&typeof v==='object')Object.assign(T[k],v);else if(v!=null&&v!=='')T[k]=v}
const S='fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'
const IC={
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/></svg>',
  ext:'<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h6.5V10M12.5 3.5 4 12"/></svg>',
  job:`<svg class="ico" viewBox="0 0 24 24" ${S}><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M12 11.5v2"/></svg>`,
  coffee:`<svg class="ico" viewBox="0 0 24 24" ${S}><path d="M4 9h13v4.5A5.5 5.5 0 0 1 11.5 19h-2A5.5 5.5 0 0 1 4 13.5V9Z"/><path d="M17 10.5h1.25a2.75 2.75 0 0 1 0 5.5H16.5M8 3.5c-.7.8-.7 1.7 0 2.5M12 3.5c-.7.8-.7 1.7 0 2.5"/></svg>`,
  chat:`<svg class="ico" viewBox="0 0 24 24" ${S}><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.05 0 1.75-.85 1.75-1.8 0-.45-.18-.86-.47-1.17a1.7 1.7 0 0 1-.46-1.18c0-.95.77-1.6 1.72-1.6h1.96a4 4 0 0 0 4-4c0-4.1-3.8-7.25-8.5-7.25Z"/><circle cx="7.75" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="9.5" cy="7.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14" cy="7" r="1.1" fill="currentColor" stroke="none"/><circle cx="17" cy="10.4" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  x:`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg>`,
  up:`<svg viewBox="0 0 20 20" ${S}><path d="M4 10h12M11 5l5 5-5 5"/></svg>`,
  back:`<svg width="20" height="20" viewBox="0 0 20 20" ${S}><path d="M12 4.5 6.5 10l5.5 5.5"/></svg>`,
}
const TOP=['job','coffee','chat']
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
const fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]??'')
const pop=layer.querySelector('.pop'),cta=host.querySelector('.cta')
let st
const reset=()=>{st={topic:null,step:0,name:'',company:'',email:'',msg:'',sent:false,errs:{}}}
reset()
/* open/close: the card grows out of the Let's connect button and folds back into it, like the My workflow Kit modal.
   Interrupting reverses the running motion instead of jumping. */
const E={out:'cubic-bezier(.22,1,.36,1)',inout:'cubic-bezier(.65,0,.35,1)'}
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
let pst='closed',panims=[],hubY=0,warm=0,lockY=0,lockTill=0
// The Kit card's own timing and curves (components/about/WorkflowKit): a soft lift-off, a quick unfold and a long, gentle
// settle in 760ms. The card grows out of the button's centre, fading in as it leaves it.
const FROM='scale(.4)',CLOSE=420,FOLD='cubic-bezier(.4,0,.4,1)'
function anchor(){pop.style.transform='none';const P=pop.getBoundingClientRect(),B=cta.getBoundingClientRect();pop.style.transform=''
  pop.style.transformOrigin=`${(B.left+B.width/2-P.left).toFixed(1)}px ${(B.top+B.height/2-P.top).toFixed(1)}px`}
const pdone=()=>pst==='opening'?pOpened():pClosed()
function pOpened(){pst='open';panims.forEach(a=>a.cancel());panims=[]}
function pClosed(){pst='closed';pop.classList.remove('open') // hidden first: iOS can show one last frame when an animation is removed
  panims.forEach(a=>a.cancel());panims=[];swAll.forEach(o=>cancelAnimationFrame(o.raf));swAll=[]}
const open=()=>{
  if(pst==='open'||pst==='opening')return
  if(pst==='closed')lockY=scrollY
  cta.setAttribute('aria-expanded','true');place()
  if(pst==='closing'&&panims.length){panims.forEach(a=>a.reverse());pst='opening';panims[0].onfinish=pdone;return}
  reset();render();pop.scrollTop=hubY=0;pop.classList.add('open');pst='opening';pop.focus({preventScroll:true})
  if(RM()){pOpened();return}
  // Safari paints a large layer in tiles, and tiles first painted while the card is already growing can blink or go
  // missing. So the card is painted once at its full size, unseen, and only then grows.
  pop.style.opacity='.001';warm=requestAnimationFrame(()=>{warm=requestAnimationFrame(()=>{warm=0;grow()})})}
const grow=()=>{
  anchor()
  panims=[pop.animate([{transform:FROM},{transform:FROM,offset:.3,easing:E.inout},{transform:'none'}],{duration:760,easing:E.out,fill:'both'}),
    pop.animate([{opacity:0},{opacity:1,offset:.18},{opacity:1}],{duration:760,easing:'linear',fill:'both'})]
  pop.style.opacity='';panims[0].onfinish=pdone}
const close=()=>{
  if(pst==='closed'||pst==='closing')return
  cta.setAttribute('aria-expanded','false');lockTill=kb?performance.now()+700:0;cta.focus({preventScroll:true});holdPage()
  if(warm){cancelAnimationFrame(warm);warm=0;pClosed();pop.style.opacity='';return}
  if(pst==='opening'&&panims.length){panims.forEach(a=>a.reverse());pst='closing';panims[0].onfinish=pdone;return}
  pst='closing'
  if(RM()){pClosed();return}
  // it folds back into the button: one even scale (nothing gets squashed) while the card is trimmed to the button's own
  // rectangle and corners, landing exactly on it as it fades out
  const P=pop.getBoundingClientRect(),B=cta.getBoundingClientRect(),k=B.width/P.width,h=B.height/k
  pop.style.transformOrigin='0 0'
  panims=[pop.animate([{transform:'translate(0px,0px) scale(1)'},{transform:`translate(${(B.left-P.left).toFixed(1)}px,${(B.top-P.top).toFixed(1)}px) scale(${k.toFixed(4)})`}],{duration:CLOSE,easing:FOLD,fill:'both'}),
    pop.animate([{clipPath:'inset(-64px -64px -64px -64px round 92px)'},{clipPath:'inset(0px 0px 0px 0px round 28px)',offset:.12},{clipPath:`inset(0px 0px ${(P.height-h).toFixed(1)}px 0px round ${(h/2).toFixed(1)}px)`}],{duration:CLOSE,easing:FOLD,fill:'both'}),
    pop.animate([{opacity:1},{opacity:.9,offset:.45},{opacity:.6,offset:.75},{opacity:0}],{duration:CLOSE,easing:'linear',fill:'both'})]
  // the photo and text are gone before the card reaches the button, so only the plain shape lands on it
  ;[...pop.children].forEach(c=>panims.push(c.animate([{opacity:1},{opacity:0,offset:.6},{opacity:0}],{duration:CLOSE,easing:'linear',fill:'both'})))
  panims[0].onfinish=pdone}
const BTN='blue'
if(BTN==='sec')cta.classList.add('sec')
cta.onclick=()=>pst==='open'||pst==='opening'?close():open()
on(window,'keydown',e=>{if(e.key==='Escape'&&pop.classList.contains('open'))close()})
on(document,'pointerdown',e=>{if(pop.classList.contains('open')&&!pop.contains(e.target)&&!cta.contains(e.target)&&!busy&&!st.sent)close()})
const xBtn=`<button class="x" data-a="close" aria-label="Close">${IC.x}</button>`
const XD=`<div class="xdock">${xBtn}</div>`
pop.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a
  if(a==='close')close()
  if(a==='topic'){hubY=pop.scrollTop;st.topic=b.dataset.t;st.step=0;st.errs={};st.mode='msg';render(true);pop.scrollTop=0}
  if(a==='mode'){st.mode=b.dataset.m;st.errs={};render()}
  if(a==='back'||a==='redo'){pop.focus({preventScroll:true});reset();render(true);pop.scrollTop=hubY} // the options come back where they were left
})

/* ---------- 1 · Chat: one question at a time, answers stack like a thread ---------- */
function renderChat(anim){
  const t=st.topic,X=T[t]||{}
  let h=`<div class="chat"><div class="thread">`
  h+=`<div class="head"><div><p class="me">${T.title}.</p><p class="me sec">${T.sub}</p></div></div>`
  if(!t){h+=`<div class="picks in">${TOP.map(k=>`<button class="pick" data-a="topic" data-t="${k}">${IC[k]}${T[k].title}</button>`).join('')}</div>`}
  else{
    h+=`<div class="you"><span>${T[t].title}</span></div>`
    h+=`<div><p class="me">${X.lead}</p></div>`
    const ans=[[T.name,st.name],[T.mail,st.email],[T.msg,st.msg]].slice(0,st.step)
    if(ans.length)h+=`<div class="you">${ans.map(([l,v])=>`<small>${l}</small><span>${esc(v)}</span>`).join('<div style="height:8px"></div>')}</div>`
    if(st.sent){h+=`<div class="in"><p class="me">${fill(T.thanks,{name:esc(st.name.split(' ')[0])})}</p><p class="me sec">${fill(T.sent,{email:esc(st.email)})}</p></div>`}
    else{
      const q=[[T.name,T.namePh,'name','text'],[T.mail,T.mailPh,'email','email'],[T.msg,X.ph,'msg','']][st.step]
      const err=st.errs[q[2]]
      h+=`<form class="comp in" id="cf" novalidate><label for="cin">${q[0]}</label>${q[2]==='msg'?`<textarea id="cin" rows="3" placeholder="${q[1]}"></textarea>`:`<input id="cin" type="${q[3]}" placeholder="${q[1]}" autocomplete="${q[2]==='name'?'name':'email'}">`}
        ${err?`<div class="err" style="padding:0 16px 8px">${T.err[q[2]]}</div>`:''}
        <div class="ft"><span class="note">${st.step+1} / 3</span><button class="go" type="submit" aria-label="${st.step===2?T.send:'Next'}">${IC.up}</button></div></form>`
    }
  }
  h+=`</div>${t?`<div class="redo"><button data-a="redo">${T.redo}</button></div>`:''}</div>`
  pop.innerHTML=XD+h
  const f=pop.querySelector('#cf')
  if(f){const i=f.querySelector('#cin');setTimeout(()=>i.focus({preventScroll:true}),anim?250:0)
    if(st.step<2)i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();f.requestSubmit()}})
    f.onsubmit=e=>{e.preventDefault();const v=i.value.trim(),k=['name','email','msg'][st.step]
      const ok=k==='email'?isEmail(v):!!v
      if(!ok){st.errs={[k]:1};renderChat();return}
      st[k]=v;st.errs={};if(st.step===2)st.sent=true;else st.step++;renderChat(true);pop.scrollTop=pop.scrollHeight}}
}

/* ---------- 2 · Contact card: who you're writing to, one screen ---------- */
// Cal.com booking page. Placeholder until the real event link is set up.
const CAL='https://cal.com/domenicoloia/30min'
const BOOK=false // Book a call switch for A coffee + Let’s talk about design, off for now
function formHTML(t){
  const X=T[t],e=st.errs,bk=BOOK&&(t==='chat'||t==='coffee'),call=bk&&st.mode==='call'
  const top=`${OPT==='hub'?`<figure class="ill" aria-hidden="true"><svg>${ILL[t]()}</svg></figure>`:''}${OPT==='hub'?`<div class="hd"><h3 class="ttl">${X.title}</h3><p class="lead">${X.lead}</p></div>`:`<p class="lead">${X.lead}</p>`}`+
    (bk?`<div class="seg" role="tablist" aria-label="How to talk"><span class="th ${call?'r':''}" aria-hidden="true"></span><button type="button" role="tab" data-a="mode" data-m="msg" aria-selected="${!call}">Write to me</button><button type="button" role="tab" data-a="mode" data-m="call" aria-selected="${call}">Book a call</button></div>`:'')
  if(call) return `<div class="form in">${top}<div class="cal"><span class="ci3">${IC.cal}</span><span class="ct"><b>30 min video call</b><small>Pick a time that suits you in my calendar.</small></span></div>
    <div class="row"><span class="note">Opens Cal.com in a new tab.</span><a class="send" href="${CAL}" target="_blank" rel="noopener">Pick a time${IC.ext}</a></div></div>`
  return `<form class="form in" id="ff" novalidate>${top}
    <div class="two ${t==='job'?'stk':''}">${fld('name',`<input name="name" placeholder="${T.namePh}" aria-label="${T.name}" autocomplete="name" value="${esc(st.name)}"`)}
    ${t==='job'?`<label class="f"><input name="company" placeholder="Company name" aria-label="Company name" autocomplete="organization" value="${esc(st.company||'')}"></label>`:''}
    ${fld('email',`<input name="email" type="email" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="${T.mailPh}" aria-label="${T.mail}" autocomplete="email" value="${esc(st.email)}"`)}</div>
    ${fld('msg',`<textarea name="msg" placeholder="${X.ph}" aria-label="${T.msg}"`,`>${esc(st.msg)}</textarea>`)}
    <div class="row end"><button class="send cta2" type="submit">${T.send}</button></div></form>`
}
/* ---------- validation: quiet while typing, checks when you leave a field, clears the moment it's fixed ---------- */
// a field with its own error slot, wired for screen readers
const fld=(k,open,close='>')=>{const m=st.errs[k]||''
  return `<label class="f ${m?'bad':''}">${open} aria-invalid="${!!m}" aria-describedby="e-${k}" aria-required="true"${close}<div class="err" id="e-${k}" aria-live="polite">${m}</div></label>`}
const TYPO={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmal.com':'gmail.com','gmail.co':'gmail.com','gamil.com':'gmail.com','gnail.com':'gmail.com','hotmial.com':'hotmail.com','hotmail.co':'hotmail.com','outlok.com':'outlook.com','outlook.co':'outlook.com','yahooo.com':'yahoo.com','yaho.com':'yahoo.com','icloud.co':'icloud.com','iclod.com':'icloud.com'}
function check(k,raw){const v=(raw||'').trim()
  if(k==='name')return !v?T.err.name:v.length<2?'Add your full name.':''
  if(k==='msg')return !v?T.err.msg:''
  if(k==='email'){if(!v)return T.err.email
    if(/\s/.test(v))return 'Remove the spaces from your email.'
    const at=v.split('@').length-1
    if(at===0)return 'An email needs an @, like name@company.com.'
    if(at>1)return 'Use only one @ in your email.'
    const[u,d]=v.split('@')
    if(!u)return 'Add the part before the @, like name@company.com.'
    if(!d)return 'Add the part after the @, like name@company.com.'
    if(!/\./.test(d)||/\.$/.test(d)||/^\./.test(d)||/\.\./.test(d))return 'Add the domain ending, like name@company.com.'
    if(TYPO[d.toLowerCase()])return `Did you mean ${u}@${TYPO[d.toLowerCase()]}?`
    if(!isEmail(v))return 'Check your email, like name@company.com.'
    return ''}
  return ''}
function showErr(f,k){const m=st.errs[k]||'',el=f.elements[k];if(!el)return
  el.closest('.f').classList.toggle('bad',!!m);el.setAttribute('aria-invalid',!!m);f.querySelector('#e-'+k).textContent=m}
const REQ=['name','email','msg']
function bindForm(again){
  const f=pop.querySelector('#ff');if(!f)return
  // while typing: save; if this field is already showing an error, re-check live so it clears (or updates) as soon as it's right
  f.oninput=e=>{const k=e.target.name;st[k]=e.target.value;if(REQ.includes(k)&&st.errs[k]){st.errs[k]=check(k,st[k]);showErr(f,k)}}
  // leaving a field: flag it only if something was typed and it's wrong (no errors for fields you simply tabbed past)
  f.addEventListener('focusout',e=>{const k=e.target.name;if(!REQ.includes(k)||!st[k].trim())return;st.errs[k]=check(k,st[k]);showErr(f,k)})
  f.onsubmit=e=>{e.preventDefault();REQ.forEach(k=>{st.errs[k]=check(k,st[k]);showErr(f,k)})
    const first=REQ.find(k=>st.errs[k]);if(first){f.elements[first].focus();return}
    sendIt(f,again)}
}
const doneHTML=()=>`<div class="done in"><figure class="ill" aria-hidden="true"><svg>${ILL.done()}</svg></figure><h3>${fill(T.thanks,{name:esc(st.name.trim().split(' ')[0])})}</h3><p>${fill(T.sent,{email:esc(st.email.trim())})}</p></div>`
function renderCard(anim){
  const t=st.topic
  let h=`<div class="card"><div class="ring"><div class="av"></div></div><h2>Domenico Loia</h2><a class="mail" href="mailto:${T.email}">${T.email}</a>
    <div class="facts"><span class="fact">Product Designer</span><span class="fact">Zürich</span><span class="fact"><span class="dot"></span><span id="clk2"></span></span></div>`
  if(st.sent)h+=doneHTML()
  else{h+=`<p class="sub">${T.sub}</p><div class="topics">${TOP.map(k=>`<button class="topic" data-a="topic" data-t="${k}" aria-pressed="${t===k}"><span class="well">${IC[k]}</span>${T[k].title}</button>`).join('')}</div>`
    if(t)h+=formHTML(t)}
  pop.innerHTML=XD+h+'</div>'
  const c=pop.querySelector('#clk2');if(c){const u=()=>c.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Zurich',hour:'2-digit',minute:'2-digit'})+' in Zürich';u()}
  bindForm(renderCard)
  if(anim&&t&&!st.sent)setTimeout(()=>pop.querySelector('#ff [name=name]')?.focus({preventScroll:true}),250)
}

/* ---------- 3 · Hub: you in the middle, the three reasons around you ---------- */
const HV='b'
const LAY=q.get('lay')==='rows'?'rows':'cols'
const BDG='polaroid'
const STY='row'
const CHEV=`<svg class="chev" width="18" height="18" viewBox="0 0 20 20" ${S}><path d="M8 5l5 5-5 5"/></svg>`

const WHO=`<span class="av"></span><b>Domenico Loia</b><small>Product Designer</small>`
function badgeHTML(){
  if(BDG==='polaroid') return `<div class="tilt"><div class="snap"><span class="ph"></span><b>Domenico Loia</b><small>Product Designer</small></div></div>`
  if(BDG==='lanyard') return `<div class="sw" id="sw"><span class="strap"></span><span class="clip"></span><div class="idc"><span class="slot"></span>${WHO}</div></div>`
  if(BDG==='nail') return `<span class="nail"></span><div class="sw" id="sw"><svg class="str" viewBox="0 0 148 60" aria-hidden="true"><path d="M74 2 6 58M74 2l68 56"/></svg><div class="idc">${WHO}</div></div>`
  if(BDG==='pin') return `<div class="sw" id="sw"><div class="idc pol">${WHO}</div><span class="pin"><i></i></span></div>`
  if(BDG==='ring') return `<span class="hook"></span><div class="sw" id="sw"><span class="ringm"></span><div class="idc rnd">${WHO}</div></div>`
  return `<div class="sw sp" id="sw"><svg class="coil" viewBox="0 0 24 80" preserveAspectRatio="none" aria-hidden="true"><path d="M12 0v6${Array.from({length:9},(_,i)=>` L20 ${10+i*7.5} L4 ${13.75+i*7.5}`).join('')} L12 80"/></svg><div class="idc">${WHO}</div></div>`
}
function hubStart(){
  const who=`<div class="who"><div class="ring"><div class="av"></div></div><h2>${T.title}</h2><p>${T.sub}</p></div>`
  if(HV==='a') return `<div class="in">${who}<div class="ol">${TOP.map(k=>`<button class="orow" data-a="topic" data-t="${k}"><span class="well">${IC[k]}</span><span class="tx"><b>${T[k].title}</b><small>${T[k].short}</small></span>${CHEV}</button>`).join('')}</div></div>`
  if(HV==='b') return `
    <div class="lan b-${BDG}">${badgeHTML()}</div>
    <div class="bhead2 in"><h2>${T.title}</h2><p>${T.sub}</p></div>
    <div class="cr ${STY}${q.has('icons')?'':' noic'}">${STY==='tag'?'<span class="rail"></span>':''}${TOP.map((k,n)=>`<button class="ci2" data-a="topic" data-t="${k}" style="--n:${n}"><span class="face"><span class="ic2">${IC[k]}</span>${STY==='row'?`<span class="tx"><b>${T[k].title}</b><small>${T[k].short}</small></span><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>`:`<b>${T[k].title}</b>`}${STY==='stamp'?'<svg class="pm" viewBox="0 0 60 30" aria-hidden="true"><path d="M0 6q7.5-5 15 0t15 0 15 0 15 0M0 15q7.5-5 15 0t15 0 15 0 15 0M0 24q7.5-5 15 0t15 0 15 0 15 0"/></svg>':''}</span>${STY==='row'?'':`<small>${T[k].short}</small>`}</button>`).join('')}</div>`
  if(HV==='c') return `<div class="in">${who}<div class="fan">${TOP.map(k=>`<button class="fc" data-a="topic" data-t="${k}"><span class="well">${IC[k]}</span><b>${T[k].title}</b><small>${T[k].short}</small></button>`).join('')}</div></div>`
  return `<div class="in"><div class="sp"><div class="ring"><div class="av"></div></div><div class="bub"><b>${T.title}</b><span>${T.sub}</span></div></div><div class="reps">${TOP.map(k=>`<button class="rep" data-a="topic" data-t="${k}">${IC[k]}${T[k].title}</button>`).join('')}</div></div>`
}

/* ---------- isometric illustrations: drawn flat, then projected (same maths as the Kit) ----------
   One line weight, rounded shapes, a white top and a softly tinted side; each floats over a plain shadow. */
const IP=(u,v,h=0)=>[.866*(u-v),.5*(u+v)-h]
const ipl=(h,x=0,y=0)=>`matrix(.866 .5 -.866 .5 ${(.866*(x-y)).toFixed(2)} ${(.5*(x+y)-h).toFixed(2)})`
const ipth=pts=>'M'+pts.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L')+'Z'
function irr(x,y,w,d,r,n=16){r=Math.min(r,w/2,d/2);const o=[],c=[[x+w-r,y+r,-90],[x+w-r,y+d-r,0],[x+r,y+d-r,90],[x+r,y+r,180]]
  c.forEach(([cx,cy,a0])=>{for(let i=0;i<=n;i++){const a=(a0+90*i/n)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}});return o}
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[]
  for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}
  for(const p of pts.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  return lo.slice(0,-1).concat(up.slice(0,-1))}
const ring=(r,n=64)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)])
// a solid between two footprints: tinted side, white top
const solid=(bot,top,h0,h1)=>{const B=bot.map(p=>IP(p[0],p[1],h0)),T=top.map(p=>IP(p[0],p[1],h1));return`<path class="s" d="${ipth(hull(B.concat(T)))}"/><path class="o" d="${ipth(T)}"/>`}
const slab=(x,y,w,d,r,h0,h1)=>{const f=irr(x,y,w,d,r);return solid(f,f,h0,h1)}
const ishadow=pts=>`<path class="shdA" d="${ipth(pts.map(p=>IP(p[0],p[1],0)))}"/>`
// a bent tube, for handles: an ink line with a white line inside it
const tube=(d,w=8)=>`<path class="tubeA" style="stroke-width:${w}" d="${d}"/><path class="tubeB" style="stroke-width:${w-3}" d="${d}"/>`
const ILL={
 job(){ // a dashed outline floating straight above a solid tile: the design and what it becomes
   const a=32,r=12,h=18,up=h+32,n=4,b=a-r,S=b*2,C=r*Math.PI/2,L=S+C,d=[]
   // a point on the outline, by distance from the middle of a corner: every dash has the same length and the corners match
   const pt=t=>{t=((t%(4*L))+4*L)%(4*L);const k=Math.floor(t/L),u=t-k*L-C/2;let x=-b+u,y=-a
     if(u<0||u>S){const g=(u<0?u:u-S)/r;x=(u<0?-b:b)+r*Math.sin(g);y=-b-r*Math.cos(g)}
     for(let i=0;i<k;i++)[x,y]=[-y,x];return IP(x,y,up)}
   for(let i=0;i<4*n;i++){const c=i*L/n,w=L/n*.29;d.push('M'+[...Array(9)].map((_,j)=>pt(c-w+j*w/4).map(v=>v.toFixed(2)).join(' ')).join('L'))}
   return ishadow(irr(-a,-a,2*a,2*a,r))+slab(-a,-a,2*a,2*a,r,8,h)+`<g class="bob"><path class="k" d="${d.join('')}"/></g>`},
 coffee(){ // an octagonal moka pot (Bialetti style)
   const R=Math.PI/8,ng=(r)=>[...Array(8)].map((_,i)=>[r*Math.cos(R+i*Math.PI/4),r*Math.sin(R+i*Math.PI/4)])
   const wall=(a,b,h0,h1)=>{let s=solid(ng(a),ng(b),h0,h1);[0,1].forEach(i=>{const B=IP(...ng(a)[i],h0),T=IP(...ng(b)[i],h1);s+=`<path class="k2" d="M${B}L${T}"/>`});return s}
   let s=ishadow(ring(32))
   s+=tube('M28 -66H44Q50 -66 48.500 -60L45 -44',9)
   s+=wall(28,21,4,36)+wall(21,27,36,68)
   s+=`<path class="o" d="M-31 -71L-42 -73L-30 -58Z"/>`
   s+=solid(ng(27),ng(9),68,77)+solid(ring(5),ring(5),77,84)
   return s+`<g class="steam"><path class="k" d="M-46 -98c-5 6 5 10 0 16"/><path class="k" d="M-36 -94c-5 6 5 10 0 16"/></g>`},
 chat(){ // a chat bubble with typing dots, facing you straight on and seen slightly from above, like the moka pot
   const H=50
   return `<ellipse class="shdA" cy="-1" rx="33" ry="9"/><g class="bob">${bubble(H,9)}<g transform="translate(0 ${-H})"><circle class="ink dot" cx="-17" r="4"/><circle class="ink dot" r="4"/><circle class="ink dot" cx="17" r="4"/></g></g>`},
 done(){ // a closed envelope with a check
   const W=88,D=60,b=IP(W/2-1,4,22)
   return ishadow(irr(-W/2,-D/2,W,D,10))+`<g class="bob">${slab(-W/2,-D/2,W,D,10,14,22)}<g transform="${ipl(22,-W/2,-D/2)}"><path class="k" d="M4 5L${W/2-5} ${D*.54}Q${W/2} ${D*.6} ${W/2+5} ${D*.54}L${W-4} 5"/></g>
     <g transform="translate(${b[0].toFixed(1)} ${b[1].toFixed(1)})"><g class="ckpop"><circle class="ink" r="11.5"/><path class="ck" d="M-4.6 .2L-1.4 3.4L4.8 -3"/></g></g></g>`}
}
// the bubble: a rounded slab standing on its edge, its middle at height H, with t of its top edge showing; the tail grows out of its outline
function bubble(H,t){const f=irr(-40,-26,80,52,24),P=[],q=(a,b,c,t)=>[0,1].map(k=>(1-t)*(1-t)*a[k]+2*t*(1-t)*b[k]+t*t*c[k])
  const T=[[-4,26],[-12,34],[-23,38]],U=[[-23,38],[-27,39],[-26,35]],V=[[-26,35],[-24,30],[-27,22.5]]
  f.forEach(p=>{if(p[0]<-4&&p[0]>-28&&p[1]>20)return;P.push(p);if(p[1]>25.99&&!P.t&&p[0]>-17){P.t=1;for(const c of[T,U,V])for(let i=0;i<=8;i++)P.push(q(...c,i/8))}})
  const B=P.map(p=>[p[0],p[1]-H-t]),A=P.map(p=>[p[0],p[1]-H]),n=P.length,w=P.map((_,i)=>{const[a,b]=[i,(i+1)%n].sort((x,y)=>B[y][0]-B[x][0]);return'M'+[A[a],A[b],B[b],B[a]].map(p=>p.map(x=>x.toFixed(2)).join(' ')).join('L')+'Z'}).join('')+ipth(B)
  return`<path class="e" d="${w}"/><path class="f" d="${w}"/><path class="o" d="${ipth(A)}"/>`}
function fitIll(){const sv=pop.querySelector('.ill svg');if(!sv)return;const b=sv.getBBox(),p=6
  sv.setAttribute('viewBox',`${(b.x-p).toFixed(1)} ${(b.y-p).toFixed(1)} ${(b.width+2*p).toFixed(1)} ${(b.height+2*p).toFixed(1)}`)}

/* ---------- playful touches ----------
   Dots: a faint isometric dot field behind the polaroid (the homepage loader's language). It ripples around your
   cursor, a wave runs through it when the popup opens, and clicking the polaroid area sends a pulse.
   Tilt: the polaroid leans toward your cursor with a soft glare.
   Burst: a small puff of dots when your message is sent.
   One rAF loop, only while the popup is open; canvas capped at 2x pixel density. */
const PLAY={...opts.PLAY}
;(q.get('play')||'').split(',').forEach(x=>{if(x.startsWith('-'))PLAY[x.slice(1)]=false})
let playRaf=0,pDots=null,pTilt=null,pPtr={x:-1e4,y:-1e4,in:false},pT0=performance.now(),justSent=false
pop.addEventListener('pointermove',e=>{pPtr.x=e.clientX;pPtr.y=e.clientY;pPtr.in=e.pointerType!=='touch'})
pop.addEventListener('pointerleave',()=>{pPtr.in=false})
const clampP=(x,a,b)=>Math.max(a,Math.min(b,x))
function mountDots(lan){
  const cv=document.createElement('canvas');cv.className='pdots';cv.setAttribute('aria-hidden','true');lan.prepend(cv)
  const ctx=cv.getContext('2d'),D=[],pulses=[];let W=0,H=0,dpr=0
  const size=()=>{const r=lan.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(r.width!==W||r.height!==H||d!==dpr){W=r.width;H=r.height;dpr=d;cv.width=Math.round(W*d);cv.height=Math.round(H*d);build()}}
  const build=()=>{D.length=0;const sx=17.32,sy=10,cx=W/2,cy=H/2;for(let r=-1;r*sy<H+sy;r++)for(let c=-1;c*sx<W+sx;c++){const x=c*sx+(r%2?sx/2:0),y=r*sy
    const nx=(x-cx)/(W*.5),ny=(y-cy)/(H*.55),m=Math.max(0,1-Math.hypot(nx,ny));if(m<=0)continue;D.push({x,y,m:m*m,d0:Math.hypot(x-W,y)})}}
  const ink=()=>getComputedStyle(pop).color||'#1a1a1a'
  lan.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();pulses.push({x:e.clientX-r.left,y:e.clientY-r.top,t0:performance.now()});if(pulses.length>4)pulses.shift()})
  size();requestAnimationFrame(()=>cv.classList.add('on'))
  let sx=W/2,sy=H/2,on=0,col=ink(),tc=0
  return{cv,frame(now,dt){size();if(++tc%30===0)col=ink()
    const r=cv.getBoundingClientRect(),inside=pPtr.in&&pPtr.x>r.left-40&&pPtr.x<r.right+40&&pPtr.y>r.top-40&&pPtr.y<r.bottom+120
    const k=1-Math.pow(.88,dt*60);sx+=((inside?pPtr.x-r.left:W/2)-sx)*k;sy+=((inside?pPtr.y-r.top:H/2)-sy)*k;on+=((inside?1:0)-on)*(1-Math.pow(.92,dt*60))
    const t=(now-pT0)/1000,bst=isDk()?1.6:1
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=col
    for(const d of D){const dist=Math.hypot(d.x-sx,d.y-sy)
      let dy=Math.sin(t*3.2-dist*.06)*(.6+on*1.6)*Math.exp(-dist/140)
      const intro=t-d.d0/700;if(intro>0&&intro<1.2)dy-=3.5*Math.sin(intro*Math.PI)*Math.exp(-intro*2)
      let a=.13*d.m+.3*on*Math.exp(-dist/70)*d.m
      for(const p of pulses){const age=(now-p.t0)/1000;if(age>1.4)continue;const rr=Math.hypot(d.x-p.x,d.y-p.y)-age*260,w=Math.exp(-rr*rr/400)*(1-age/1.4);dy-=4*w;a+=.25*w*d.m}
      const rad=1+.7*on*Math.exp(-dist/60)
      if(intro<0){a*=.0}else if(intro<.4){a*=intro/.4}
      ctx.globalAlpha=Math.min(.6,a*bst);ctx.beginPath();ctx.arc(d.x,d.y+dy,rad,0,6.2832);ctx.fill()}
    ctx.globalAlpha=1;for(let i=pulses.length-1;i>=0;i--)if((now-pulses[i].t0)>1400)pulses.splice(i,1)}}}
function mountTilt(w){const snap=w.querySelector('.snap');let rx=0,ry=0,go=0,gx=50,gy=30
  return{frame(now,dt){const r=snap.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=pPtr.x-cx,dy=pPtr.y-cy,near=pPtr.in&&Math.hypot(dx,dy)<320
    const k=1-Math.pow(.86,dt*60),trx=near?clampP(-dy/18,-9,9):0,try_=near?clampP(dx/16,-12,12):0
    rx+=(trx-rx)*k;ry+=(try_-ry)*k;go+=((near?1:0)-go)*k
    gx+=((near?clampP(50+dx/r.width*80,0,100):50)-gx)*k;gy+=((near?clampP(30+dy/r.height*80,0,100):30)-gy)*k
    w.style.setProperty('--rx',rx.toFixed(2)+'deg');w.style.setProperty('--ry',ry.toFixed(2)+'deg')
    snap.style.setProperty('--go',(go*.9).toFixed(3));snap.style.setProperty('--gx',gx.toFixed(1)+'%');snap.style.setProperty('--gy',gy.toFixed(1)+'%')}}}
function burst(host){const cv=document.createElement('canvas');cv.className='burst';cv.setAttribute('aria-hidden','true');host.prepend(cv)
  const r=host.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=r.width,H=r.height+80;cv.style.height=H+'px';cv.style.top='-40px';cv.width=W*d;cv.height=H*d
  const ctx=cv.getContext('2d'),ink=getComputedStyle(pop).color,acc=getComputedStyle(pop).getPropertyValue('--accent').trim()||'#006e9c'
  const il=host.querySelector('.ill svg'),ir=il&&il.getBoundingClientRect(),oy=ir?ir.top-r.top+ir.height/2+40:56
  const P=[...Array(28)].map((_,i)=>{const a=-Math.PI/2+(Math.random()-.5)*2.4,v=160+Math.random()*180;return{x:W/2,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1.2+Math.random()*1.4,c:i%5===0?acc:ink,life:.9+Math.random()*.5}})
  const t0=performance.now();let last=t0
  const step=now=>{const dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(d,0,0,d,0,0)
    let alive=0;for(const p of P){if(t>p.life)continue;alive++;p.vy+=520*dt;p.vx*=Math.pow(.2,dt);p.vy*=Math.pow(.6,dt);p.x+=p.vx*dt;p.y+=p.vy*dt
      ctx.globalAlpha=Math.max(0,1-t/p.life)*.8;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.2832);ctx.fill()}
    if(alive)requestAnimationFrame(step);else cv.remove()}
  requestAnimationFrame(step)}
function playMount(){pDots=null;pTilt=null
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const lan=pop.querySelector('.lan.b-polaroid')
  if(lan&&PLAY.dots&&!rm)pDots=mountDots(lan)
  const w=pop.querySelector('.lan .tilt');if(w){w.style.removeProperty('--rx');w.style.removeProperty('--ry')}
  if(w&&PLAY.tilt&&!rm)pTilt=mountTilt(w)
  if(justSent){justSent=false;const dn=pop.querySelector('.done');if(dn&&PLAY.burst&&!rm)burst(dn)}
  if((pDots||pTilt)&&!playRaf){let last=performance.now();const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now
      if(!pop.classList.contains('open')||(!pDots&&!pTilt)){playRaf=0;return}
      if(pDots){if(!pDots.cv.isConnected)pDots=null;else pDots.frame(now,dt)}
      if(pTilt)pTilt.frame(now,dt)
      playRaf=requestAnimationFrame(loop)};playRaf=requestAnimationFrame(loop)}}
function renderHub(anim){
  const t=st.topic
  let h=`<div class="hub">`
  if(!t) h+=hubStart()
  else {
    h+=`<div class="top"><div><h2>${T.title}</h2></div></div><div class="in"><button class="back" data-a="back">${IC.back}${T.back}</button>
      </div>`
    h+=st.sent?doneHTML():formHTML(t)
  }
  pop.innerHTML=XD+h+'</div>'
  if(!t)requestAnimationFrame(hangUp)
  bindForm(renderHub)
  fitIll()
  pT0=performance.now();playMount()
  // not on touch screens: the form is seen whole first, and the keyboard comes when a field is tapped
  if(anim&&t&&!st.sent&&!TOUCH())setTimeout(()=>pop.querySelector('#ff [name=name]')?.focus({preventScroll:true}),250)
}

/* ---------- pendulum: badge (and tags) swing like a hanging card; drag to throw ---------- */
let swAll=[]
function pendulum(el,{kick=0,stiff=38,damp=2.2,grab=false}={}){
  const o={el,a:kick,v:0,raf:0}
  const step=(dt)=>{const acc=-stiff*Math.sin(o.a)-damp*o.v;o.v+=acc*dt;o.a+=o.v*dt}
  let last=0
  const tick=n=>{const dt=Math.min(.032,(n-(last||n))/1000)||.016;last=n
    if(!o.drag)step(dt)
    o.el.style.transform=`rotate(${o.a*57.3}deg)`
    if(o.drag||Math.abs(o.a)>.0008||Math.abs(o.v)>.002)o.raf=requestAnimationFrame(tick);else{o.raf=0;last=0;o.el.style.transform=''}}
  o.go=()=>{if(!o.raf)o.raf=requestAnimationFrame(tick)}
  o.nudge=v=>{o.v+=v;o.go()}
  if(grab){
    let px=0,lt=0
    el.addEventListener('pointerdown',e=>{o.drag=true;el.setPointerCapture(e.pointerId);px=e.clientX;lt=performance.now();o.go()})
    el.addEventListener('pointermove',e=>{if(!o.drag){return}const r=el.getBoundingClientRect(),cx=r.left+r.width/2,top=r.top
      const na=Math.max(-.9,Math.min(.9,Math.atan2(e.clientX-cx,180)*.9+o.a*.1)),t=performance.now()
      o.v=(na-o.a)/Math.max(.008,(t-lt)/1000);o.a=na;lt=t})
    const up=()=>{if(!o.drag)return;o.drag=false;o.v=Math.max(-8,Math.min(8,o.v));o.go()}
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
  }
  if(kick)o.go()
  return o
}

function springy(el){
  const coil=el.querySelector('.coil'),card=el.querySelector('.idc'),o={y:-46,v:0,raf:0}
  let last=0
  const draw=()=>{card.style.transform=`translateY(${o.y}px)`;coil.style.transform=`scaleY(${(80+o.y)/80})`}
  const tick=n=>{const dt=Math.min(.032,(n-(last||n))/1000)||.016;last=n
    if(!o.drag){const a=-160*o.y-7*o.v;o.v+=a*dt;o.y+=o.v*dt}
    draw()
    if(o.drag||Math.abs(o.y)>.05||Math.abs(o.v)>.5)o.raf=requestAnimationFrame(tick);else{o.raf=0;last=0;o.y=0;draw()}}
  o.go=()=>{if(!o.raf)o.raf=requestAnimationFrame(tick)}
  let sy=0,y0=0
  el.addEventListener('pointerdown',e=>{o.drag=true;el.setPointerCapture(e.pointerId);sy=e.clientY;y0=o.y;o.go()})
  el.addEventListener('pointermove',e=>{if(o.drag)o.y=Math.max(-30,Math.min(60,y0+(e.clientY-sy)*.7))})
  const up=()=>{o.drag=false;o.go()};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
  el.addEventListener('pointerenter',()=>{if(!o.drag){o.v+=90;o.go()}})
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){o.y=0}
  draw();o.go();return o
}
function hangUp(){
  swAll.forEach(o=>cancelAnimationFrame(o.raf));swAll=[]
  const sw=pop.querySelector('#sw')
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches
  if(!sw){}else if(sw.classList.contains('sp')){swAll.push(springy(sw))}else{
  const badge=pendulum(sw,{kick:rm?0:(BDG==='ring'?-.45:-.32),grab:true,stiff:BDG==='pin'?55:38});swAll.push(badge)
  // moving the pointer across the badge gives it a small push, like brushing past it
  let lx=null;sw.addEventListener('pointermove',e=>{if(badge.drag)return;if(lx!=null)badge.nudge((e.clientX-lx)*.012);lx=e.clientX})
  sw.addEventListener('pointerleave',()=>lx=null)}
  pop.querySelectorAll('.tag .ci2').forEach((b,n)=>{const o=pendulum(b,{kick:rm?0:(n%2?.12:-.1),stiff:60,damp:2.6});swAll.push(o)
    b.addEventListener('pointerenter',e=>o.nudge(e.movementX>0?.9:-.9))})
}
const render=(a)=>({chat:renderChat,card:renderCard,hub:renderHub})[OPT](a)
/* scrolling over the popup scrolls only the popup: the site's smooth scroll (Lenis) never sees it, and at the
   popup's top or bottom (or when it has nothing to scroll) the page behind stays put */
pop.setAttribute('data-lenis-prevent','');pop.tabIndex=-1
on(pop,'wheel',e=>{e.stopPropagation();const max=pop.scrollHeight-pop.clientHeight,t=pop.scrollTop,dy=e.deltaY
  if(e.ctrlKey)return
  if(max<=1||(dy<0&&t<=0)||(dy>0&&t>=max-1))e.preventDefault()},{passive:false})
let ty=0,moved=false
on(pop,'touchstart',e=>{ty=e.touches[0].clientY;moved=false},{passive:true})
on(pop,'touchmove',e=>{e.stopPropagation();const y=e.touches[0].clientY,dy=ty-y,max=pop.scrollHeight-pop.clientHeight,t=pop.scrollTop;ty=y;moved=true
  if(e.touches.length<2&&e.cancelable&&(max<=1||(dy<0&&t<=0)||(dy>0&&t>=max-1)))e.preventDefault()},{passive:false})
/* On touch screens Safari scrolls the page to bring a focused field above the keyboard, although the card already takes
   care of that: the page slid away behind it, and closing then folded into a button that was no longer there.
   Safari looks at where the field is at the moment it gets focus, so for that moment (never painted) it is moved to the
   top, and Safari sees nothing to scroll to. Should the page move anyway, it is put straight back. */
const TOUCH=()=>matchMedia('(pointer: coarse)').matches
const isField=f=>!!f&&/^(INPUT|TEXTAREA)$/.test(f.tagName)
const park=f=>{f.style.transform='translateY(-2000px)';requestAnimationFrame(()=>{f.style.transform=''})}
on(pop,'touchend',e=>{const f=e.target;if(moved||!isField(f)||f===document.activeElement||!TOUCH())return
  e.preventDefault();park(f);f.focus({preventScroll:true})},{passive:false})
on(pop,'focusin',e=>{if(isField(e.target)&&TOUCH())park(e.target)})
function holdPage(){if(TOUCH()&&Math.abs(scrollY-lockY)>1)scrollTo({top:lockY,behavior:'instant'})}
on(window,'scroll',()=>{if(pst!=='closed'||performance.now()<lockTill)holdPage()},{passive:true})
on(window,'touchstart',()=>{if(pst==='closed')lockTill=0},{passive:true})
/* while the popup is open the page behind stays still: wheel, trackpad, touch and scroll keys outside the popup do
   nothing (caught before the site's smooth scroll sees them); pinch-zoom and typing are left alone */
const SK=new Set([' ','PageDown','PageUp','ArrowDown','ArrowUp','Home','End'])
const isOpen=()=>pop.classList.contains('open')
const lockEv=e=>{if(!isOpen()||e.ctrlKey||pop.contains(e.target))return;e.preventDefault();e.stopPropagation()}
on(window,'wheel',lockEv,{capture:true,passive:false});on(window,'touchmove',lockEv,{capture:true,passive:false})
on(window,'keydown',e=>{if(!isOpen()||!SK.has(e.key)||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target
  if(t&&t.closest&&t.closest('input,textarea,select,button,a,[contenteditable]'))return
  if(!pop.contains(t)){e.preventDefault();return}
  const max=pop.scrollHeight-pop.clientHeight,dn=(['PageDown','ArrowDown','End'].includes(e.key))||(e.key===' '&&!e.shiftKey)
  if(max<=1||(dn&&pop.scrollTop>=max-1)||(!dn&&pop.scrollTop<=0))e.preventDefault()},{capture:true})
const MOB=()=>matchMedia('(max-width:599.98px)').matches
/* the on-screen keyboard: iOS lays it over the page without resizing it, so a card sized to the page ends up partly under
   the keyboard with nothing to scroll. While it's up, the card fits the part of the screen that is still visible, so its
   content scrolls and the close button stays in reach. */
const vv=window.visualViewport
const kbd=()=>!!vv&&vv.scale<1.05&&document.documentElement.clientHeight-vv.height>120&&pop.contains(document.activeElement)&&/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)
let kb=false
function place(){const B=cta.getBoundingClientRect(),m=MOB(),was=kb;kb=kbd()
  const top=kb?Math.round(vv.offsetTop+8):Math.max(16,Math.round(B.bottom+16))
  pop.style.top=top+'px';pop.style.maxHeight=kb?Math.round(vv.height-16)+'px':`calc(100dvh - ${top+16}px)`
  pop.style.right=m?'':Math.max(16,Math.round(document.documentElement.clientWidth-B.right))+'px'
  if(kb&&!was)showField()}
// keeps the field being typed in clear of the card's edges and the close button
function showField(){const f=document.activeElement;if(!/^(INPUT|TEXTAREA)$/.test(f.tagName)||!pop.contains(f))return
  const P=pop.getBoundingClientRect(),F=f.getBoundingClientRect(),lo=P.top+72,hi=P.bottom-24
  if(F.bottom>hi)pop.scrollTop+=F.bottom-hi;else if(F.top<lo)pop.scrollTop-=lo-F.top}
// a closing card keeps its place: the keyboard leaving at the same time must not move it mid-way
const replace=()=>{if(pst!=='closed'&&pst!=='closing')place()}
if(vv){on(vv,'resize',replace);on(vv,'scroll',replace)}
on(pop,'focusin',()=>{if(kb)requestAnimationFrame(showField)})
on(pop,'focusout',()=>setTimeout(replace,80))
on(window,'resize',replace);on(window,'scroll',replace,{passive:true})
/* Send: posts straight to his inbox through Web3Forms (or the Form URL, if set), then shows the sent state */
T.sending=T.sending||'Sending…';T.fail=T.fail||'Couldn’t send it right now. Please try again or write to {email}.'
function deliver(){const d={topic:(T[st.topic]||{}).title||st.topic,name:st.name.trim(),company:(st.company||'').trim(),email:st.email.trim(),message:st.msg.trim()}
  const url=opts.endpoint||'https://api.web3forms.com/submit'
  if(!opts.endpoint&&!opts.key)return Promise.reject('no access key')
  const body=opts.endpoint?d:{access_key:opts.key,subject:`${d.topic}: ${d.name}${d.company?' ('+d.company+')':''}`,from_name:'domenicoloia.com',Topic:d.topic,name:d.name,...(d.company?{company:d.company}:{}),email:d.email,message:d.message}
  return fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
    .then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||j.success===false||j.success==='false')throw j}))}
let busy=false
function sendIt(f,again){if(busy)return;busy=true
  const b=f.querySelector('.send'),lbl=b.textContent,row=b.closest('.row');let er=row.querySelector('.err.snd');if(er)er.textContent=''
  b.disabled=true;b.textContent=T.sending;b.setAttribute('aria-busy','true')
  deliver().then(()=>{busy=false;st.sent=true;justSent=true;pop.focus({preventScroll:true});again(true);pop.scrollTop=0;replace()}).catch(()=>{busy=false;if(!b.isConnected)return
    b.disabled=false;b.textContent=lbl;b.removeAttribute('aria-busy')
    if(!er){er=document.createElement('div');er.className='err snd';er.setAttribute('role','alert');row.prepend(er)}
    er.textContent=fill(T.fail,{email:T.email})})}
return ()=>{OFF.forEach(f=>f());cancelAnimationFrame(warm);cta.onclick=null;cancelAnimationFrame(playRaf);swAll.forEach(o=>cancelAnimationFrame(o.raf));panims.forEach(a=>{try{a.cancel()}catch(e){}});cta.setAttribute('aria-expanded','false')}
}
