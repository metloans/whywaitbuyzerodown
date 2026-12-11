'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';

export default function BackToResults({className=''}:{className?:string}){
  const [hasResults,setHasResults]=useState(false);
  useEffect(()=>{try{setHasResults(Boolean(sessionStorage.getItem('wwb-quiz-resume')||sessionStorage.getItem('wwb-va-quiz')))}catch{}},[]);
  if(!hasResults)return null;
  return <Link className={`backToQuizResults ${className}`} href="/"><ArrowLeft size={15}/> Back to your saved results</Link>;
}
