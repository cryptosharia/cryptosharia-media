import adapterAuto from '@sveltejs/adapter-auto';
import adapterNode from '@sveltejs/adapter-node';

const isVercel = Boolean(process.env.VERCEL) || process.env.ADAPTER === 'vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Preserves Vercel compatibility when VERCEL=1 or ADAPTER=vercel,
		// and uses adapter-node for Docker / standalone VPS deployments.
		adapter: isVercel
			? adapterAuto()
			: adapterNode({
					out: 'build',
					precompress: true
				}),
		alias: {
			$types: './types',
		}
	}
};

export default config;
