import { json } from '@sveltejs/kit';
import process from 'node:process';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
    return json({
        status: 'ok',
        uptime: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
    });
};
