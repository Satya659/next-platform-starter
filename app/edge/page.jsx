export const metadata = { title: 'Runtime' };
export const dynamic = 'force-dynamic';

export default function Page() {
    return <section><h1 className="mb-6">Deployment runtime</h1><p>Environment: {process.env.VERCEL_ENV || 'local'}</p></section>;
}
