import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "./Magnetic";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "dark" | "light" | "ghost";
  magnetic?: boolean;
  block?: boolean;
  arrow?: ReactNode;
};

export function Button({ variant = "dark", magnetic = true, block, arrow = "→", className, children, ...rest }: Props) {
  const cls = ["btn", variant === "light" && "btn--light", variant === "ghost" && "btn--ghost", block && "btn--block", className]
    .filter(Boolean)
    .join(" ");
  const external = rest.href?.startsWith("http");
  const el = (
    <a className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      <span>{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        {arrow}
      </span>
    </a>
  );
  return magnetic && !block ? <Magnetic>{el}</Magnetic> : el;
}
