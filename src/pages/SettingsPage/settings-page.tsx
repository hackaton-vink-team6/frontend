import type { FC } from 'react';
import { useAppDispatch } from '@/store';
import { switchPage } from '@/store/app/slice';
import { Pages } from '@/types';
import { Icon } from '@/components/UI/Icon';
import { Typography } from '@/components/UI/Typography';
import { NavButton } from '@/components/UI/NavButton';
import styles from './settings-page.module.scss';

const items = [
  {
    title: 'Запрос',
    description:
      'Ввод и редактирование значений по умолчанию, которые будут указываться в запросе',
  },
  {
    title: 'Методы оплаты',
    description: 'Добавление быстрых действий на рабочий стол.',
  },
  {
    title: 'Клиенты',
    description:
      'Редактирование параметров отправки уведомления о просроченной задолженности клиента, которое будет приходить на ваш рабочий стол',
  },
  {
    title: 'Условия оплаты',
    description: 'Редактирование условий оплаты по умолчанию для клиентов',
  },
  {
    title: 'Склад',
    description:
      'Ввод и редактирование значений по умолчанию для уведомления о минимальном остатке товара на складе.',
  },
  {
    title: 'Честный знак',
    description:
      'Включение или выключение использования системы "Честный знак"',
  },
];

export const SettingsPage: FC = () => {
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(switchPage(Pages.root));
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <NavButton
          className={styles.close}
          iconName="close"
          view="secondary"
          hover="border"
          onClick={handleClose}
          aria-label="Закрыть"
        />

        <header className={styles.header}>
          <Icon type="settings" size="medium" className={styles.gear} />
          <div className={styles.headerText}>
            <Typography
              htmlTag="h1"
              size="l"
              weight="medium"
              className={styles.title}
            >
              Общие настройки
            </Typography>
            <Typography className={styles.subtitle}>
              Общие настройки внутри системы
            </Typography>
          </div>
        </header>

        <div className={styles.content}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.title} className={styles.item}>
                <Typography
                  htmlTag="h2"
                  size="m"
                  weight="medium"
                  className={styles.itemTitle}
                >
                  {item.title}
                </Typography>
                <Typography className={styles.itemDescription}>
                  {item.description}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

