import { getAcademyVisibility } from '$lib/api';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    return { academyVisibility: await getAcademyVisibility() };
};
