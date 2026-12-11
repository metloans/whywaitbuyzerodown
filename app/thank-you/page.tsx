import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft,CheckCircle2,Home} from 'lucide-react';

export const metadata:Metadata={title:'Thank You | Why Wait? Buy Zero Down',description:'Thank you for contacting Why Wait? Buy Zero Down.',robots:{index:false,follow:false}};

export default function ThankYouPage(){return <div className="nextStepPage"><header className="header"><div className="wrap nav"><Link className="logo" href="/"><span className="mark"><Home size={22}/></span><span>WHY WAIT<span className="logoAccent">?</span><small>BUY ZERO DOWN</small></span></Link><nav className="nextNav"><Link href="/programs">Explore Programs</Link></nav></div></header>
 <main className="nextMain"><div className="wrap"><div className="nextThanks"><CheckCircle2 size={55}/><span className="nextUpper">YOUR NEXT STEP</span><h1>Thanks for reaching out.</h1><p>If you just submitted a callback request, we'll review it and follow up using the information you provided. If you scheduled an appointment, check the confirmation from HubSpot for your meeting details.</p><div className="nextThanksLinks"><Link className="nextSolidButton" href="/programs">Explore More Programs</Link><Link href="/">Return Home <ArrowLeft size={16}/></Link></div><p className="nextHubSpotDisclosure">No loan application, underwriting review, preapproval or credit check occurs from requesting a call or appointment. <Link href="/privacy">Privacy Notice</Link></p></div></div></main>
 </div>}
