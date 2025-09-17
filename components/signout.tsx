'use client';
import { signOut } from 'next-auth/react';
export function SignOut(){ return <button className="btn cursor-pointer" onClick={() => signOut({ callbackUrl: '/login' })}>Sign out</button>; }
