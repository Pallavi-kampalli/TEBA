import React from 'react';
import { GruhaJyothiCard } from './GruhaJyothiCard';

export function GruhaJyothiTab({ lang, t }) {
  return (
    <div>
      <GruhaJyothiCard
        units={175}
        lang={lang}
        t={t}
        isVerified={true}
      />
    </div>
  );
}
