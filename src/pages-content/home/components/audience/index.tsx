import { Gap } from '@alfalab/core-components/gap';
import { List } from '@alfalab/core-components/list';
import { Typography } from '@alfalab/core-components/typography';

export const Audience = () => {
  return (
    <>
      <Typography.Title tag='h2'>Для кого это</Typography.Title>
      <Gap size='s' />
      <Typography.Text tag='p'>
        Платформа создана с учётом реальных задач и болей разных участников
        процесса найма:
      </Typography.Text>
      <Gap size='s' />
      <Typography.Text tag='p'>👨‍💼 Техлиды:</Typography.Text>
      <List tag='ul' marker='•'>
        <List.Item>
          Систематизация подхода к интервью и вовлечение команд.
        </List.Item>
        <List.Item>
          Стандартизация интервью в своей дирекции — одни и те же критерии и
          вопросы для всех кандидатов.
        </List.Item>
        <List.Item>Быстрое подключение новых интервьюеров.</List.Item>
      </List>
      <Gap size='s' />
      <Typography.Text tag='p'>🧑‍💻 Интервьюеры:</Typography.Text>
      <List tag='ul' marker='•'>
        <List.Item>
          Не нужно тратить часы на сбор вопросов — всё уже собрано и
          структурировано по темам.
        </List.Item>
        <List.Item>
          Оценка кандидатов по прозрачной и понятной системе.
        </List.Item>
        <List.Item>
          Получение рекомендаций для проведения технического интервью.
        </List.Item>
      </List>
      <Gap size='s' />
      <Typography.Text tag='p'>🧑‍💼 Руководители/менеджеры:</Typography.Text>
      <List tag='ul' marker='•'>
        <List.Item>
          Получение объективной обратной связи по кандидату по итогам каждого
          интервью.
        </List.Item>
        <List.Item>
          Снижение влияния субъективных решений за счёт единой оценки.
        </List.Item>
        <List.Item>
          Интервью проводится с учётом действующих требований к позиции.
        </List.Item>
      </List>
    </>
  );
};
