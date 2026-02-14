import { default as pino } from 'pino';
export declare const createLogger: (logPath: string) => Promise<pino.Logger>;
