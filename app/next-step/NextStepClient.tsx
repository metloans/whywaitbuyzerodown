'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowLeft,ArrowRight,CalendarDays,Check,Clock3,Headphones,Home,PhoneCall,ShieldCheck,UserRoundCheck,Video} from 'lucide-react';
import BackToResults from '../components/BackToResults';
import HubSpotCallbackEmbed from './HubSpotCallbackEmbed';
import HubSpotMeetingEmbed from './HubSpotMeetingEmbed';

type Mode='call'|'schedule';
type Props={slug:string;programTitle:string;specialistRole:string;initialMode:Mode};

export default function NextStepClient({slug,programTitle,specialistRole,initialMode}:Props){
  const [mode,setMode]=useState<Mode>(initialMode);
  // Keeping the iframe mounted after the first visit avoids losing typed answers
  // when a visitor switches to the calendar and back.
  const [callPanelVisited,setCallPanelVisited]=useState(initialMode==='call');
  return <div className="nextStepPage">
    <header className="header"><div className="wrap nav"><Link className="logo" href="/"><span className="mark"><Home size={22} strokeWidth={2.5}/></span><span>WHY WAIT<span className="logoAccent">?</span><small>BUY ZERO DOWN</small></span></Link><nav className="nextNav"><Link href="/programs">Compare Programs</Link><Link href={slug?`/programs/${slug}`:'/'}><ArrowLeft size={15}/> {slug?'Back to Guide':'Home'}</Link></nav></div></header>
    <main>
      <section className="nextHero"><div className="wrap nextHeroInner">
        <div className="nextEyebrow"><UserRoundCheck size={15}/> PERSONAL GUIDANCE · WASHINGTON</div>
        <h1>Your next step, <em>your way.</em></h1>
        <p>Questions about buying a home with little or no money down? Request a callback or book a personal conversation with a mortgage professional.</p>
        <div className="nextContext"><span className="nextContextLabel">PROGRAM YOU'RE EXPLORING</span><strong>{programTitle}</strong><span>{specialistRole} consultation</span></div>
      </div></section>
      <section className="nextMain"><div className="wrap nextLayout">
        <div className="nextPrimary">
          <div className="nextSectionIntro"><span className="nextUpper">TAKE YOUR NEXT STEP</span><h2>How would you like to connect?</h2><p>Requests are initially reviewed by Michael Ross. He can answer your questions personally or connect you with an experienced participating member of his team.</p></div>
          <div className="nextChoiceGrid" role="group" aria-label="Choose how to connect">
            <button type="button" className={`nextChoice ${mode==='call'?'selected':''}`} onClick={()=>{setMode('call');setCallPanelVisited(true)}} aria-pressed={mode==='call'}><span className="nextChoiceIcon"><PhoneCall size={24}/></span><strong>Request a Call</strong><small>Ask a specialist to reach out to you.</small><span className="nextChoiceArrow">{mode==='call'?<Check size={18}/>:<ArrowRight size={18}/>}</span></button>
            <button type="button" className={`nextChoice ${mode==='schedule'?'selected':''}`} onClick={()=>setMode('schedule')} aria-pressed={mode==='schedule'}><span className="nextChoiceIcon"><CalendarDays size={24}/></span><strong>Schedule an Appointment</strong><small>Choose a time for a 30-minute consultation.</small><span className="nextChoiceArrow">{mode==='schedule'?<Check size={18}/>:<ArrowRight size={18}/>}</span></button>
          </div>
          {callPanelVisited&&<section className="nextContactPanel" aria-label="Request a callback" hidden={mode!=='call'}>
            <div className="nextPanelHeader"><div className="nextPanelIcon"><PhoneCall size={24}/></div><div><span className="nextUpper">OPTION 01</span><h3>Let's connect by phone.</h3><p>Complete the secure request form below and we'll follow up about your home financing questions.</p></div></div>
            <HubSpotCallbackEmbed programTitle={programTitle}/>
          </section>}
          {mode==='schedule'&&<section className="nextContactPanel" aria-label="Schedule an appointment">
            <div className="nextPanelHeader"><div className="nextPanelIcon"><CalendarDays size={24}/></div><div><span className="nextUpper">OPTION 02</span><h3>Find a time that works.</h3><p>Schedule a no-obligation conversation about {programTitle}.</p></div></div>
            <div className="nextMeetingFeatures"><span><Clock3 size={18}/> 30 minutes</span><span><PhoneCall size={18}/> Phone consultation</span><span><Video size={18}/> Zoom may be available in the future</span></div>
            <HubSpotMeetingEmbed/>
          </section>}
          <div className="nextBelowLinks"><BackToResults/><Link href="/programs"><ArrowLeft size={15}/> Compare other programs</Link></div>
        </div>
        <aside className="nextAside"><div className="nextAsideCard"><span className="nextUpper">WHAT HAPPENS NEXT?</span><h3>One conversation. More clarity.</h3><ul><li><span><Check size={17}/></span><div><strong>Start with your questions</strong><p>Discuss program requirements, costs and next steps.</p></div></li><li><span><Check size={17}/></span><div><strong>Speak with an experienced professional</strong><p>Michael Ross reviews inquiries and coordinates with his team.</p></div></li><li><span><Check size={17}/></span><div><strong>Move forward only if you're ready</strong><p>No obligation to apply or proceed.</p></div></li></ul><div className="nextAsideAssurance"><ShieldCheck size={18}/> No credit check to request a conversation</div></div><div className="nextSupportCard"><Headphones size={24}/><div><strong>Your questions are welcome.</strong><p>Whether you're comparing VA, USDA or Washington assistance programs, we're happy to talk through your questions.</p></div></div></aside>
      </div></section>
    </main>
    <footer className="guideFooter"><div className="wrap"><Link href="/programs" className="guideFooterBack"><ArrowLeft size={16}/> Explore All Programs</Link><p>Requesting a call or booking a consultation is not a mortgage application, credit inquiry, preapproval, loan commitment or approval guarantee. Zero down does not necessarily mean zero closing costs. Why Wait? Buy Zero Down is an independent mortgage-information and referral website, not a government agency. For information about how your request is handled, read our <Link href="/privacy" className="nextFooterPrivacyLink">Privacy Notice</Link>. Loan products, availability and licensing are subject to the participating lender.</p><small>© {new Date().getFullYear()} Why Wait? Buy Zero Down. Washington launch.</small></div></footer>
  </div>;
}
