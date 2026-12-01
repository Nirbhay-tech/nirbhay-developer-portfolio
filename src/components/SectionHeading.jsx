export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title.split("<br/>").map((part, index) => (
          <span key={index}>
            {index > 0 && <br />}
            {part}
          </span>
        ))}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}
