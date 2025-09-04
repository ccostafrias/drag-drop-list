import React from 'react'

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function Highlight({ text = '', query = '' }) {
  if (!query) return <>{text}</>;

  const safeQuery = query.trim();
  if (!safeQuery) return <>{text}</>;

  const regex = new RegExp(`(${escapeRegExp(safeQuery)})`, 'ig');
  const parts = text.split(regex);

  console.log(text, parts)

  return (
    <>
      {parts.map((part, i) => {
        const isMatch = part.toLowerCase() === safeQuery.toLowerCase();
        return isMatch ? (
          <mark key={i} className="bg-yellow-300 text-black px-0.5 rounded">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}
