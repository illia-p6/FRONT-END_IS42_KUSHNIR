export default function GoodsCard({ title, price, img }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{price.toLocaleString('uk-UA')} ₴</p>
    </div>
  );
}
