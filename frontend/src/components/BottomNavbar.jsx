import { useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { RiFileList3Fill } from 'react-icons/ri';

export default function BottomNavbar(){
    const [activeTab, setActiveTab] = useState('home');

    const navItems = [
        {
            id: 'home',
            label: 'Home',
            icon: <FaHome />,
            directory: '/'
        },
        {
            id: 'transactions',
            label: 'Transactions',
            icon: <RiFileList3Fill />,
            directory: '/transactions'
        }
    ];

    return(
        <nav className=" fixed bottom-0 left-0 right-0 z-50 grid grid-flow-col-dense bg-white border rounded-t-2xl border-gray-200 shadow-lg md:hidden">
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <a 
                        key={item.id}
                        href={item.directory}
                        onClick={() => setActiveTab(item.id)}
                        className={"flex flex-col justify-center items-center py-8"}
                    >
                        <span className="text-4xl">
                            {item.icon}
                        </span>
                    </a>
                )
            })}
            

        </nav>
    )
}

            // <a href="/" className={"flex flex-col"}>
            //     <FaHome />
            //     <h3>Home</h3>
            // </a>
            // <a href="/transactions">
            //     <RiFileList3Fill />
            //     <h3>Transactions</h3>
            // </a>