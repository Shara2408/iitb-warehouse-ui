import {defineConfig} from '@playwright/test';
const baseURL=process.env.UI_BASE_URL||process.env.BASE_URL||'http://127.0.0.1:5173';
export default defineConfig({testDir:'./tests',fullyParallel:false,reporter:[['list'],['json',{outputFile:process.env.PLAYWRIGHT_JSON_OUTPUT_FILE||'playwright-report.json'}]],use:{baseURL,browserName:'chromium'},});
