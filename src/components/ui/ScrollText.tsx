import { Fragment } from "react";
type Props = { text: string; as?: "p" | "h2"; className?: string; id?: string };
export function ScrollText({ text, as: Tag = "p", className, id }: Props) {
  return <Tag className={className} id={id} data-reading>{text.split(" ").map((word, index) => <Fragment key={`${word}-${index}`}><span data-reading-word>{word}</span>{" "}</Fragment>)}</Tag>;
}
