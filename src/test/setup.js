// AI-assisted - see AI-USAGE.md #<1>

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest'   // Extends Vitest with Jest-DOM matchers
import i18n from "../i18n";

i18n.changeLanguage("en");

// Automatically clean up DOM trees after every test case
afterEach(() => {
    cleanup();
})