'use server';

// Fail closed until authenticated, rate-limited Vercel Blob storage is configured.
export async function uploadShapeAction() {
    throw new Error('Storage writes are disabled');
}
export async function listShapesAction() {
    return [];
}
export async function getShapeAction() {
    return null;
}
