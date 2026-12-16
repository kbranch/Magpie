import { describe, test, expect } from 'vitest';
import { slotDataToArgs } from '@/archipelago/args';
import cases from './slotDataCases.json';

describe('slotDataToArgs', () => {
    test.each(cases)('$name', ({ slot_data, expected }) => {
        expect(slotDataToArgs(slot_data, {})).toMatchObject(expected);
    });
});