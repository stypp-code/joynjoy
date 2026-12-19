import type { ReactNode } from "react";
import { HeightTable } from "./HeightTable";

/** What can and cannot be worn in the water (the dress code page's picture rows). */
const dressOk = ["T-shirts", "Shorts", "Bermudas", "Capris", "Swimsuits"];
const dressNo = ["Sarees", "Salwar kameez", "Dupattas", "Formal trousers", "Dress shirts", "Burkhas", "Shawls", "Scarves", "School uniform", "Jeans"];

function Chips({ items, tone }: { items: string[]; tone: "ok" | "no" }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={tone === "ok" ? "Permitted" : "Not permitted"}>
      {items.map((i) => (
        <li
          key={i}
          className={
            tone === "ok"
              ? "rounded-full bg-teal/25 px-3.5 py-1.5 text-[15px] font-extrabold"
              : "rounded-full bg-coral/15 px-3.5 py-1.5 text-[15px] font-extrabold text-[#a8321f]"
          }
        >
          {i}
        </li>
      ))}
    </ul>
  );
}

/** "Label: text" becomes a bold label when the label is short (a few words, no full stop). */
function Labelled({ text }: { text: string }) {
  const at = text.indexOf(": ");
  if (at > 0) {
    const label = text.slice(0, at);
    if (label.split(" ").length <= 6 && !label.includes(".")) {
      return (
        <>
          <strong className="font-extrabold">{label}:</strong> {text.slice(at + 2)}
        </>
      );
    }
  }
  return <>{text}</>;
}

/**
 * Renders a policy written one line per string:
 * "## " heading, "### " subheading, "- " list item, "@@NAME@@" an inline block, anything else a paragraph.
 */
export function PolicyBody({ lines }: { lines: string[] }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    const items = list;
    out.push(
      <ul key={`ul-${out.length}`} className="grid gap-2 pl-6 marker:text-teal [list-style:disc]">
        {items.map((li, i) => (
          <li key={i}>
            <Labelled text={li} />
          </li>
        ))}
      </ul>,
    );
    list = [];
  };

  lines.forEach((line, i) => {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      return;
    }
    flush();
    if (line.startsWith("## ")) {
      out.push(
        <h2 key={i} className="mt-4 font-splash text-[26px] leading-tight uppercase md:text-[28px]">
          {line.slice(3)}
        </h2>,
      );
    } else if (line.startsWith("### ")) {
      out.push(
        <h3 key={i} className="mt-1 text-[19px] leading-snug font-extrabold md:text-[20px]">
          {line.slice(4)}
        </h3>,
      );
    } else if (line === "@@HEIGHT_TABLE@@") {
      out.push(
        <div key={i}>
          <HeightTable />
        </div>,
      );
    } else if (line === "@@DRESS_OK@@") {
      out.push(<Chips key={i} items={dressOk} tone="ok" />);
    } else if (line === "@@DRESS_NO@@") {
      out.push(<Chips key={i} items={dressNo} tone="no" />);
    } else {
      out.push(
        <p key={i}>
          <Labelled text={line} />
        </p>,
      );
    }
  });
  flush();

  return <div className="visitor-details grid gap-4 text-[16px] leading-[1.6] md:text-[18px]">{out}</div>;
}
