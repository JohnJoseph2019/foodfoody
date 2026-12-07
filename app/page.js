import Link from 'next/link';

export default function Home() {
    return (
        <main>
            <h1 style={{color: 'white', textAlign: 'center'}}>
                Time to get started!
            </h1>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    color: 'white',
                }}>
                <Link href='/meals' style={{textAlign: 'center'}}>
                    View Meals
                </Link>
                <Link href='/community' style={{textAlign: 'center'}}>
                    View Community
                </Link>
                <Link href='/meals/share' style={{textAlign: 'center'}}>
                    View Shared Meals
                </Link>
            </div>
        </main>
    );
}
