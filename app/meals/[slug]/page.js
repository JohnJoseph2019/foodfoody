export default async function YourFood({params}) {
    const data = await params;
    const {slug} = data;
    return (
        <main>
            <h1 style={{color: 'white', textAlign: 'center'}}>
                Your Food Page
            </h1>
            <p>{slug}</p>
        </main>
    );
}
