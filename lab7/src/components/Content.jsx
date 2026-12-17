import { Component } from 'react';

const themes = {
  hobbies: [{ background: '#1d3557', color: '#f1faee' }, { background: '#ffb703', color: '#023047' }],
  films: [{ background: '#2a9d8f', color: '#ffffff' }, { background: '#e76f51', color: '#000000' }],
};

export default class Content extends Component {
  state = { hobbies: -1, films: -1 };            // -1 — початковий стиль, далі 0/1 по черзі

  toggle = key => this.setState(s => ({ [key]: s[key] === 0 ? 1 : 0 }));
  style = key => themes[key][this.state[key]];

  render() {
    return (
      <div>
        <p>Народився 28 серпня 2007 року в місті Київ.</p>
        <p>Закінчив школу №136 у Києві (2024), навчаюсь у КПІ ім. Ігоря Сікорського, ФІОТ.</p>
        <ul style={this.style('hobbies')} onClick={() => this.toggle('hobbies')}>
          <li>Тренажерний зал</li><li>Frontend-програмування</li><li>Подорожі Україною</li>
        </ul>
        <ol style={this.style('films')} onClick={() => this.toggle('films')}>
          <li>«Месники: Фінал»</li><li>«Гаррі Поттер і філософський камінь»</li><li>«Людина-павук: Додому шляху нема»</li>
        </ol>
        <p>Улюблене місто — Київ.</p>
      </div>
    );
  }
}
