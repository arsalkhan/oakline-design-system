import React from 'react';
import { SwitchAndSave } from '../prototypes/SwitchAndSave.jsx';
import { DeniedAtTheCounter as DeniedPrototype } from '../prototypes/DeniedAtTheCounter.jsx';
import { KnowThePrice as PricePrototype } from '../prototypes/KnowThePrice.jsx';

export default { title: 'Prototypes', parameters: { layout: 'fullscreen' } };

export const SameMedicine = { name: 'Same medicine', render: () => <SwitchAndSave /> };
export const DeniedAtTheCounter = { name: 'Denied at the counter', render: () => <DeniedPrototype /> };
export const KnowThePrice = { name: 'Know the price', render: () => <PricePrototype /> };
