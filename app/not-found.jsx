import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export default function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center min-h-[100vh] px-4 text-center'>
            <h1 className='text-6xl font-bold gradient-title mb-4'>
                Oops! 404
            </h1>
            <h2 className='text-3xl font-semibold mb-4 text-[#F24CFF]'>
                This page is lost in cyberspace 🌌
            </h2>
            <p className='text-gray-600 mb-8 text-lg'>
                Don’t stress, let’s get you back on track! 🚀
            </p>
        
            <Link href="/">
                <Button className='bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:scale-105 transition-transform'>
                    Take me home 🏡
                </Button>
            </Link>
        </div>
    );
}
