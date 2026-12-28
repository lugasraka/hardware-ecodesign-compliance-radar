export function HighlightPhrase({
  text,
  phrase,
}: {
  text: string;
  phrase: string;
}) {
  const index = text.indexOf(phrase);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark
        className="px-0.5 text-inherit"
        style={{ background: "linear-gradient(transparent 52%, #efc65b 52%)" }}
      >
        {phrase}
      </mark>
      {text.slice(index + phrase.length)}
    </>
  );
}
