import type {Metadata} from 'next';
import NextStepClient from './NextStepClient';
import {programs} from '../../lib/programs';
export const metadata:Metadata={title:'Talk with a Mortgage Specialist | Why Wait? Buy Zero Down',description:'Request a callback or explore scheduling a conversation about Washington home financing options.'};

type PageProps={searchParams:Promise<{program?:string;mode?:string}>};
export default async function NextStepPage({searchParams}:PageProps){
  const {program,mode}=await searchParams;
  const slug=typeof program==='string'&&Object.prototype.hasOwnProperty.call(programs,program)?program:'';
  const title=slug?programs[slug].name:'Washington Home Financing';
  const isDpa=slug?programs[slug].category==='Washington down payment assistance':false;
  const role=isDpa?'Down Payment Assistance Specialist':slug==='va-zero-down'?'VA Home Loan Specialist':slug==='usda-zero-down'?'USDA Home Loan Specialist':'Mortgage Loan Specialist';
  return <NextStepClient slug={slug} programTitle={title} specialistRole={role} initialMode={mode==='schedule'?'schedule':'call'}/>;
}
