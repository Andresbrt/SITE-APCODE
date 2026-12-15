import "@/styles/services.css";
import type { Service } from "@/content/types";

const L = "#b6f23a";
const B = "#1c2b44";

export function ServiceIllustration({ icon }: { icon: Service["icon"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 240" className="h-auto w-full max-w-md" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {icon === "web" && (<>
        <rect x="30" y="30" width="260" height="180" rx="12" fill="#0b1424" stroke={B} strokeWidth="2" />
        <path d="M30 62h260" stroke={B} strokeWidth="2" />
        {[48, 66, 84].map((x, i) => <circle key={x} cx={x} cy="46" r="4" fill={i ? B : L} />)}
        <rect x="52" y="82" width="120" height="14" rx="4" fill={L} opacity=".8" />
        <rect x="52" y="108" width="190" height="8" rx="4" fill={B} />
        <rect x="52" y="126" width="150" height="8" rx="4" fill={B} />
        <rect x="52" y="152" width="70" height="26" rx="6" stroke={L} strokeWidth="2" className="svc-node" />
        <rect x="200" y="140" width="68" height="52" rx="8" stroke={B} strokeWidth="2" />
      </>)}
      {icon === "code" && (<>
        <rect x="30" y="30" width="260" height="180" rx="12" fill="#0b1424" stroke={B} strokeWidth="2" />
        <path d="m70 90-24 24 24 24M250 90l24 24-24 24" stroke={L} strokeWidth="6" />
        <path d="m180 76-40 76" stroke={L} strokeWidth="6" className="svc-node" />
        <rect x="90" y="176" width="140" height="8" rx="4" fill={B} />
      </>)}
      {icon === "bolt" && (<>
        <circle cx="70" cy="120" r="22" stroke={B} strokeWidth="2" />
        <circle cx="160" cy="60" r="22" stroke={L} strokeWidth="2" className="svc-node" />
        <circle cx="160" cy="180" r="22" stroke={B} strokeWidth="2" />
        <circle cx="260" cy="120" r="22" stroke={L} strokeWidth="2" />
        <path d="M92 110 138 70M92 130l46 40M182 70l56 38M182 170l56-38" stroke={L} strokeWidth="2" className="svc-flow" />
        <path d="M165 50 152 62h16l-12 12" stroke={L} strokeWidth="2.5" />
      </>)}
      {icon === "link" && (<>
        <rect x="24" y="86" width="84" height="68" rx="10" fill="#0b1424" stroke={B} strokeWidth="2" />
        <rect x="212" y="86" width="84" height="68" rx="10" fill="#0b1424" stroke={B} strokeWidth="2" />
        <path d="M108 104h104M108 136h104" stroke={L} strokeWidth="2" className="svc-flow" />
        <circle cx="160" cy="120" r="14" stroke={L} strokeWidth="2" className="svc-node" />
        <path d="M44 108h44M44 124h30M232 108h44M232 124h30" stroke={B} strokeWidth="3" />
      </>)}
      {icon === "wrench" && (<>
        <g className="svc-gear"><circle cx="120" cy="120" r="46" stroke={L} strokeWidth="2" strokeDasharray="14 8" /><circle cx="120" cy="120" r="30" stroke={B} strokeWidth="2" /><circle cx="120" cy="120" r="8" fill={L} /></g>
        <g className="svc-gear" style={{ animationDirection: "reverse" }}><circle cx="226" cy="76" r="30" stroke={B} strokeWidth="2" strokeDasharray="10 7" /><circle cx="226" cy="76" r="6" fill={B} /></g>
        <path d="M60 200h200" stroke={B} strokeWidth="2" />
        <path d="M60 200h110" stroke={L} strokeWidth="3" className="svc-node" />
      </>)}
    </svg>
  );
}
