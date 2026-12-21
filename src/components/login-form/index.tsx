'use client';

import { useState } from 'react';

import { Button } from '@alfalab/core-components/button';
import { Gap } from '@alfalab/core-components/gap';
import { Input } from '@alfalab/core-components/input';
import { Toast } from '@alfalab/core-components/toast';

import styles from './index.module.scss';

export const LoginForm = () => {
  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [toastOpen, setToastOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          login: loginValue.trim(),
          password: passwordValue,
        }),
      });

      if (!res.ok) {
        // Локальная симуляция для статического хостинга (GitHub Pages):
        // API-роут отсутствует (404), считаем вход успешным.
        if (res.status === 404) {
          window.location.replace('/');
          return;
        }
        throw new Error('invalid');
      }

      window.location.replace('/');
    } catch {
      setToastOpen(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className={styles.content} onSubmit={onSubmit}>
        <Input
          block
          label='Логин'
          labelView='inner'
          size={56}
          clear
          value={loginValue}
          onClear={() => setLoginValue('')}
          onChange={(e) => setLoginValue(e.target.value)}
        />
        <Gap size='m' />
        <Input
          block
          label='Пароль'
          labelView='inner'
          size={56}
          type='password'
          clear
          value={passwordValue}
          onClear={() => setPasswordValue('')}
          onChange={(e) => setPasswordValue(e.target.value)}
        />
        <Gap size='m' />
        <Button
          view='primary'
          type='submit'
          loading={loading}
          disabled={!loginValue || !passwordValue}
        >
          Войти
        </Button>
      </form>

      <footer className={styles.footer} />

      <Toast
        open={toastOpen}
        badge='negative-alert'
        title='Неверный логин или пароль'
        className={styles.toast}
        hasCloser
        onClose={() => setToastOpen(false)}
        autoCloseDelay={1500}
      />
    </>
  );
};
