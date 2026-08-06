import type { ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  className?: string;
  href: string;
  showArrow?: boolean;
  variant?: "primary" | "secondary";
};

export function ButtonLink({
  children,
  className = "",
  href,
  showArrow = false,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <a
      className={`button-link button-link--${variant} ${className}`.trim()}
      href={href}
    >
      <span>{children}</span>
      {showArrow ? (
        <span className="button-link__arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </a>
  );
}
