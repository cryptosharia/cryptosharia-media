import { fail, redirect } from '@sveltejs/kit';
import { getTeamMember, sendMessage } from '$lib/api';
import type { Actions, PageServerLoad } from './$types';

// This profile is managed in Unified Admin. Use its ID so slug edits keep working.
const CEO_MEMBER_ID = 'd552aa8b-b1ef-4ead-8c2d-2e5432ca8156';

export const load: PageServerLoad = async ({ url, setHeaders }) => {
    setHeaders({ 'cache-control': 'no-store' });

    const result = await getTeamMember(CEO_MEMBER_ID);
    const member = result.data?.data;
    const ceo = member?.isActive
        ? {
            name: [member.name, member.credentials].filter(Boolean).join(', '),
            role: member.role,
            focus: member.focus,
            description: member.description,
            image: member.image || member.imageUrl || null
        }
        : null;

    return { ceo, messageSent: url.searchParams.get('pesan') === 'terkirim' };
};

function readField(form: FormData, key: string) {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
}

export const actions: Actions = {
    sendMessage: async ({ request }) => {
        const form = await request.formData();
        const name = readField(form, 'name');
        const email = readField(form, 'email');
        const message = readField(form, 'message');
        const fields = { name, email, message };

        if (name.length < 2 || name.length > 120) {
            return fail(400, { fields, error: 'Nama harus berisi 2–120 karakter.' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return fail(400, { fields, error: 'Alamat email belum valid.' });
        }
        if (email.length > 255) return fail(400, { fields, error: 'Alamat email terlalu panjang.' });
        if (message.length < 10 || message.length > 5000) {
            return fail(400, { fields, error: 'Pesan harus berisi 10–5.000 karakter.' });
        }

        const result = await sendMessage(fields);
        if (result.error) {
            return fail(result.response.status || 500, {
                fields,
                error: 'Pesan belum berhasil dikirim. Silakan coba lagi atau hubungi kami melalui WhatsApp.'
            });
        }

        throw redirect(303, '/tentang-kami?pesan=terkirim#hubungi-kami');
    }
};
