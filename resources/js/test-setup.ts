import { cleanup } from '@testing-library/react';
import { afterEach } from 'vite-plus/test';

// Testing Library only unmounts between tests by itself when Vitest globals are on.
afterEach(cleanup);
