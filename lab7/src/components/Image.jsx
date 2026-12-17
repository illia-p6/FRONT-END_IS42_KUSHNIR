import { useState } from 'react';

export default function Image({ src, alt }) {
  const [shown, setShown] = useState(true);
  const [width, setWidth] = useState(400);
  return (
    <div>
      {shown && <a href="https://kyivcity.gov.ua/" target="_blank" rel="noreferrer">
        <img src={src} alt={alt} width={width} /></a>}
      <div className="buttons">
        <button onClick={() => setShown(true)}>Додати</button>
        <button onClick={() => setWidth(w => w * 1.2)}>Збільшити</button>
        <button onClick={() => setWidth(w => Math.max(60, w / 1.2))}>Зменшити</button>
        <button onClick={() => setShown(false)}>Видалити</button>
      </div>
    </div>
  );
}
