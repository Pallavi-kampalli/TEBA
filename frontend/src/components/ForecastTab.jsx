import React from 'react';
import { NextMonthScreen } from './NextMonthScreen';

export function ForecastTab({ lang, t }) {
  return (
    <div>
      <NextMonthScreen lang={lang} t={t} historyLength={3} />
    </div>
  );
}
