import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Zap } from 'lucide-react'
import {  Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Button } from './ui/button'


const Header = () => {
  return (
    <header className='fixed w-full top-0 left-0 z-50 h-16 border-b border-white/6  bg-white/7 backdrop-blur-md'>
      <nav className='mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6'>
        <Link href='/'>
        <Image src={'/logo.png'} alt='Forge Logo' width={100} height={100} className='h-9 w-auto rounded-md'></Image></Link>

        <div className='flex items-center gap-5'>

          <Show when="signed-in">
              <UserButton />
              <Link href={'/projects'} className='text-[13px] font-medium text-white/40 transition-colors hover:text-white/80 '>Projects</Link>
          <span className='inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 px-3 bg-white/10 text-xs text-white/70 '>
          <Zap className='h-3 w-3 fill-white/70 '/>
          3 / 40 credits
        </span>
            </Show>
          

        <Show when="signed-out">
              <SignInButton mode='modal'>
                <Button variant='ghost'  className={'text-[13px] font-medium text-white/40 transition-colors hover:text-white/80'}>Sign In</Button>
                </SignInButton>
              <SignUpButton mode='modal'>
                <Button variant='ghost'  className={'text-[13px] font-medium text-white/40 transition-colors hover:text-white/80'}>Get Started
                <ArrowRight className='h-3 w-3 opacity-60'/></Button>
                
              </SignUpButton>
            </Show>
            
        </div>

        
      </nav>
    </header>
  )
} 

export default Header 