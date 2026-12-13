import Image from 'next/image';

export const metadata = { title: 'Image Optimization' };

export default function Page() {
    return (
        <section>
            <h1 className="mb-6">Next.js Image Optimization</h1>
            <div className="relative overflow-hidden rounded-lg aspect-3/2">
                <Image src="/images/corgi.jpg" alt="Corgi" fill sizes="(max-width: 1024px) 100vw, 1024px" style={{ objectFit: 'contain' }} />
            </div>
            <p className="mt-2 text-sm">Photo by Alvan Nee on Unsplash.</p>
        </section>
    );
}
