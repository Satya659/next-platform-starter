'use server';
import { getStore } from '@netlify/blobs';
import { uploadDisabled } from 'utils';

const validKey = (key) => typeof key === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(key);
function store() {
    return getStore({ name: 'shapes', consistency: 'strong' });
}

export async function uploadShapeAction({ parameters } = {}) {
    // Public demo writes require explicit server-side opt-in.
    if (uploadDisabled || process.env.ENABLE_PUBLIC_SHAPE_UPLOADS !== 'true') {
        throw new Error('Uploads are disabled');
    }
    if (!parameters || typeof parameters !== 'object') throw new Error('Invalid shape');
    const { name, seed, edges, growth, colors } = parameters;
    if (!validKey(name) || !Number.isInteger(edges) || edges < 3 || edges > 20 ||
        !Number.isInteger(growth) || growth < 2 || growth > 9 ||
        !Array.isArray(colors) || colors.length !== 2 ||
        !colors.every(c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c)) ||
        !((typeof seed === 'string' && seed.length <= 128) || (typeof seed === 'number' && Number.isFinite(seed)))) {
        throw new Error('Invalid shape parameters');
    }
    const blobStore = store();
    if (await blobStore.get(name) !== null) throw new Error('Shape already exists');
    await blobStore.setJSON(name, { name, seed, edges, growth, colors });
}

export async function listShapesAction() {
    const data = await store().list();
    return data.blobs.map(({ key }) => key).filter(validKey);
}

export async function getShapeAction({ keyName } = {}) {
    if (!validKey(keyName)) throw new Error('Invalid shape key');
    return store().get(keyName, { type: 'json' });
}
