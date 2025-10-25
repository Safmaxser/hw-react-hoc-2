import { v4 } from 'uuid';
import { List } from './components';
import type { IframeItemModel } from './models';
import './App.css'

function App() {
  const list: IframeItemModel[] = [
    {
      id: v4(),
      type: 'video',
      url: 'https://www.youtube.com/embed/rN6nlNC9WQA?rel=0&amp;controls=0&amp;showinfo=0',
      views: 50
    },
    {
      id: v4(),
      type: 'video',
      url: 'https://www.youtube.com/embed/dVkK36KOcqs?rel=0&amp;controls=0&amp;showinfo=0',
      views: 12
    },
    {
      id: v4(),
      type: 'article',
      title: 'Невероятные события в неизвестном поселке...',
      views: 175
    },
    {
      id: v4(),
      type: 'article',
      title: 'Секретные данные были раскрыты!',
      views: 1532
    },
    {
      id: v4(),
      type: 'video',
      url: 'https://www.youtube.com/embed/TKmGU77INaM?rel=0&amp;controls=0&amp;showinfo=0',
      views: 4253
    },
    {
      id: v4(),
      type: 'article',
      title: 'Кот Бегемот обладает невероятной...',
      views: 12,
    },
  ];

  return (
      <List list={list} />
  );
}

export default App
