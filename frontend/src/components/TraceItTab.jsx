import React, { useState } from 'react';
import { BillComparisonCard } from './BillComparisonCard';

export function TraceItTab({ lang, t }) {
  const [earlierId, setEarlierId] = useState('tgspdcl_prior_month_120');
  const [currentId, setCurrentId] = useState('tgspdcl_standard_142');

  const billMap = {
    tgspdcl_prior_month_120: { month: 'August 2026', units: 120, days: 28, total: 533 },
    tgspdcl_standard_142: { month: 'October 2026', units: 142, days: 30, total: 640 },
    test_different_connection: { month: 'Different Connection', units: 150, days: 30, total: 680 }
  };

  const earlierBill = billMap[earlierId] || billMap.tgspdcl_prior_month_120;
  const currentBill = billMap[currentId] || billMap.tgspdcl_standard_142;

  return (
    <div>
      <BillComparisonCard
        earlierBill={earlierBill}
        currentBill={currentBill}
        lang={lang}
        t={t}
      />
    </div>
  );
}
