import './globals.css';
import MainHeader from '@/components/main-header/main-header';

export const metadata = {
    title: 'Next level Food',
    description: 'Delicious meals to shared to our foodies community',
};

export default function RootLayout({children}) {
    return (
        <html lang='en'>
            <body>
                <MainHeader />
                {children}
            </body>
        </html>
    );
}
