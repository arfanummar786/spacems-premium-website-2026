import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "split";
  light?: boolean;
  action?: ReactNode;
  className?: string;
};

export function SectionHeader({ eyebrow, title, text, align = "split", light = false, action, className = "" }: Props) {
  const eyebrowCls = light ? "eyebrow !text-sand" : "eyebrow";
  const textCls = light ? "body-lg !text-white/70" : "body-lg";
  if (align === "left") {
    return (
      <Reveal className={`max-w-3xl ${className}`}>
        {eyebrow && <p className={eyebrowCls}>{eyebrow}</p>}
        <h2 className={`display-lg mt-5 ${light ? "text-white" : ""}`}>{title}</h2>
        {text && <p className={`${textCls} mt-6 max-w-2xl`}>{text}</p>}
        {action && <div className="mt-8">{action}</div>}
      </Reveal>
    );
  }
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <Reveal className="lg:col-span-7">
        {eyebrow && <p className={eyebrowCls}>{eyebrow}</p>}
        <h2 className={`display-lg mt-5 ${light ? "text-white" : ""}`}>{title}</h2>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
        {text && <p className={textCls}>{text}</p>}
        {action && <div className="mt-7">{action}</div>}
      </Reveal>
    </div>
  );
}
