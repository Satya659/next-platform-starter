import Link from 'next/link';
import { RandomQuote } from 'components/random-quote';

export default function Page() {
    return (
        <div className="flex flex-col gap-12">
            <section>
                <h1 className="mb-4">Next.js Platform Starter</h1>
                <p className="mb-6 text-lg">A Next.js application prepared for Vercel preview deployment.</p>
                <Link href="/image-cdn" className="btn btn-lg">Explore image optimization</Link>
            </section>
            <RandomQuote />
        </div>
    );
}
