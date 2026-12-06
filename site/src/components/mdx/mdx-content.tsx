import * as runtime from "react/jsx-runtime";
import Link from "next/link";

/**
 * Server component on purpose: Velite compiles MDX to a function body, and
 * running it on the server means the browser never needs 'unsafe-eval' in the CSP.
 */
const components = {
  a: ({ href = "", children, ...rest }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") ? (
      <a href={href} {...rest}>
        {children}
      </a>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ),
  table: (props: React.ComponentProps<"table">) => (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
};

export function MdxContent({ code }: { code: string }) {
  const fn = new Function(code);
  const Component = fn({ ...runtime }).default;
  return <Component components={components} />;
}
