import Header from './components/Header';
import Content from './components/Content';
import Image from './components/Image';
import GoodsCard from './components/GoodsCard';

const goods = [
  { id: 1, title: 'Навушники', price: 2499, img: 'goods/1f3a7.svg' },
  { id: 2, title: 'Кросівки', price: 3199, img: 'goods/1f45f.svg' },
  { id: 3, title: 'Годинник', price: 1850, img: 'goods/231a.svg' },
  { id: 4, title: 'Смартфон', price: 15999, img: 'goods/1f4f1.svg' },
  { id: 5, title: 'Рюкзак', price: 1299, img: 'goods/1f392.svg' },
  { id: 6, title: 'Термочашка', price: 549, img: 'goods/2615.svg' },
];

export default function App() {
  return (
    <>
      <section className="task">
        <h1>Завдання 1 — ЛР №4 на React</h1>
        <Header name="Кушнір Ілля Ігорович" group="ІС-42" />
        <Content />
        <Image src="kyiv.jpg" alt="Київ" />
      </section>
      <section className="task">
        <h1>Завдання 2 — Галерея товарів</h1>
        <div className="gallery">
          {goods.map(g => <GoodsCard key={g.id} {...g} />)}
        </div>
      </section>
    </>
  );
}
