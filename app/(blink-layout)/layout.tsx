import UserProviderServer from "@/app/(auth)/providers/UserProviderServer";
import Header from "@/app/(blink-layout)/components/Header";
import RightSide from "@/app/(blink-layout)/components/RightSide";
import SideMenu from "@/app/(blink-layout)/components/SideMenu";


export default function HomeLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <UserProviderServer>
            <Header/>

            <div className="min-h-screen bg-gray-900 dark:bg-black grid grid-rows-[auto_1fr] grid-cols-1">
                <div className="container mx-auto grid grid-cols-[auto_1fr_auto] min-h-full">
                    {}
                    <SideMenu/>
                    <main className="flex-1 px-4 py-6">
                        <div className="max-w mx-auto">
                            {children}
                        </div>
                    </main>
                    <RightSide/>
                </div>
            </div>
            <footer
                className="bg-gray-800 dark:bg-black border-t border-gray-700 dark:border-gray-800 py-4 col-span-full">
                <div className="container mx-auto px-4 text-gray-400 text-center">
                    <p>© 2023 Blink. All rights reserved.</p>
                </div>
            </footer>
        </UserProviderServer>
    );
}
