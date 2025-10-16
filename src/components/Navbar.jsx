import { IconMenu } from '@tabler/icons-react';
import React, { useState } from 'react'

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const dummyLinks = [
        { href: "Dashboard", path: "/dashboard" },
        { href: "Profile", path: "/profile" },
        { href: "Settings", path: "/settings" },
        { href: "Notifications", path: "/notifications" },
        { href: "Logout", path: "/logout" }
    ];

    return (
        <div className='flex justify-center'>
            <div className="flex justify-between items-center w-90 md:w-[90%] lg:w-[80%] h-15 rounded-full fixed top-4 shadow-sexy bg-white px-1.5">
                <img src="logo.png" alt="nav-logo" className='rounded-full h-[80%]' />
                <ul className='hidden lg:flex items-center gap-5 px-4'>
                    {dummyLinks.map((link, index) => (
                        <li key={index} className='font-semibold'>{link.href}</li>
                    ))}
                </ul>
                <button className='lg:hidden mr-5' onClick={() => setOpen(!open)} >
                    <IconMenu />
                </button>
                {open && (
                    <div className='absolute top-18 inset-x-0 mx-auto w-[90%] h-10'>
                        <ul className='flex flex-col items-center gap-5 bg-white rounded-xl py-3.5 lg:hidden shadow-md'>
                            {dummyLinks.map((link, index) => (
                                <li key={index} className='font-semibold'>{link.href}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}
