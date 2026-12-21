import { Accordion } from '@alfalab/core-components/accordion';
import { Gap } from '@alfalab/core-components/gap';
import { List } from '@alfalab/core-components/list';
import { Table } from '@alfalab/core-components/table';
import { Typography } from '@alfalab/core-components/typography';

import matrix from '../../../../shared/instructions/matrix.json';

import styles from './index.module.css';

export const CandidateScorePageContent = () => {
  return (
    <>
      <Typography.Title tag='h2'>Оценка кандидата</Typography.Title>
      <Gap size='xl' />
      <Typography.Text tag='p'>
        Этот блок используется для финальной оценки кандидата. На этом этапе
        интервьюер выставляет баллы по основным направлениям (JavaScript, React,
        TypeScript, лайвкодинг и др.), заполняет итоговое решение и пишет
        фидбек.
      </Typography.Text>
      <Typography.Text tag='p'>
        Ниже стандартная форма итогового решения по кандидату:
      </Typography.Text>
      <List tag='ol'>
        <List.Item>
          Итоговое решение на вакансию (тех. ок \ тех. отказ)
        </List.Item>
        <List.Item>
          Итоговое решение в банк (тех. ок \ тех. отказ) - при отказе по
          вакансии
        </List.Item>
        <List.Item>
          Соответствует ли уровень кандидата после тех. собеседования уровню
          заявленному в резюме?
        </List.Item>
        <List.Item>Комфортно ли было общение с кандидатом?</List.Item>
        <List.Item>
          Готов(а) ли ты в будущем работать с кандидатом в одной команде?
        </List.Item>
        <List.Item>Наш ли это человек?</List.Item>
        <List.Item>Какими задачами интересно заниматься?</List.Item>
      </List>
      <Gap size='m' />
      <Typography.Text tag='p'>
        Ниже представлена таблица с наименованиями тем и возможными оценками,
        которые можно выбрать для кандидата.
      </Typography.Text>
      <Typography.Text tag='p'>Шкала оценок:</Typography.Text>
      <List tag='ol'>
        <List.Item>Не знает</List.Item>
        <List.Item>Фрагментные знания</List.Item>
        <List.Item>Есть необходимая нам база, средние знания</List.Item>
        <List.Item>Знания выше среднего</List.Item>
        <List.Item>Сильные знания на уровне собеседующего или выше</List.Item>
      </List>
      <Gap size='m' />
      <Table>
        <Table.THead>
          <Table.THeadCell title='Дата'>Темы</Table.THeadCell>
          <Table.THeadCell title='Контрагент'>
            Имя интервьювера / Оценка по темам
          </Table.THeadCell>
        </Table.THead>
        <Table.TBody>
          {matrix.map((row) => (
            <Table.TRow key={row.id}>
              <Table.TCell>
                <Typography.Text
                  view='primary-small'
                  tag='div'
                  className={styles.theme}
                >
                  {row.title}
                </Typography.Text>
              </Table.TCell>

              <Table.TCell>
                <Typography.Text view='primary-small' tag='div'>
                  {row.score}
                </Typography.Text>
              </Table.TCell>
            </Table.TRow>
          ))}
        </Table.TBody>
      </Table>
      <Gap size='xl' />
      <Typography.Text tag='p' weight='bold'>
        После выставления оценок важно зафиксировать обратную связь о кандидате.
        Это помогает как самому кандидату, так и команде принять обоснованное
        решение.
      </Typography.Text>
    </>
  );
};
