'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ArrowLeft,ArrowRight,CalendarDays,Check,Clock3,Headphones,Home,LockKeyhole,PhoneCall,ShieldCheck,UserRoundCheck,Video} from 'lucide-react';
import BackToResults from '../components/BackToResults';
import HubSpotCallbackEmbed from './HubSpotCallbackEmbed';

type Mode='call'|'schedule';
type Props={slug:string;programTitle:string;specialistRole:string;initialMode:Mode};
const approved=process.env.NEXT_PUBLIC_LEAD_FLOW_APPROVED==='true';
const meetingLink=process.env.NEXT_PUBLIC_HUBSPOT_MEETING_URL||'';
const safeLink=(url:string)=>/^https:\/\//.test(url)?url:'';

export default function NextStepClient({slug,programTitle,specialistRole,initialMode}:Props){
 const [mode,setMode]=useState<Mode>(initialMode);
 const [callPanelVisited,setCallPanelVisited]=useState(initialMode==='call');
 // The approved gate is false by default. Supplying an embed ID alone cannot activate lead collection.
 const formReady=approved;
 const meetingReady=approved&&Boolean(safeLink(meetingLink));
 return <div className="nextStepPage">
   <header className="header"><div className="wrap nav"><Link className="logo" href="/"><span className="mark"><Home size={22} strokeWidth={2.5}/></span><span>WHY WAIT<span className="logoAccent">?</span><small>BUY ZERO DOWN</small></span></Link><nav className="nextNav"><Link href="/programs">Compare Programs</Link><Link href={slug?`/programs/${slug}`:'/'}><ArrowLeft size={15}/> {slug?'Back to Guide':'Home'}</Link></nav></div></header>
   <main>
    <section className="nextHero"><div className="wrap nextHeroInner">
      <div className="nextEyebrow"><UserRoundCheck size={15}/> PERSONAL GUIDANCE · WASHINGTON</div>
      <h1>Your next step, <em>your way.</em></h1>
      <p>Questions about buying a home with little or no money down? Choose a phone call or a scheduled conversation with a participating mortgage professional.</p>
      <div className="nextContext"><span className="nextContextLabel">PROGRAM YOU'RE EXPLORING</span><strong>{programTitle}</strong><span>{specialistRole} consultation</span></div>
    </div></section>
    <section className="nextMain"><div className="wrap nextLayout">
      <div className="nextPrimary">
        <div className="nextSectionIntro"><span className="nextUpper">TAKE YOUR NEXT STEP</span><h2>How would you like to connect?</h2><p>Callback requests and appointments will initially be directed to Michael Ross for review when each feature is approved and activated. He can assist personally or coordinate with the right member of his team.</p></div>
        <div className="nextChoiceGrid" role="group" aria-label="Choose how to connect">
          <button type="button" className={`nextChoice ${mode==='call'?'selected':''}`} onClick={()=>{setMode('call');setCallPanelVisited(true)}} aria-pressed={mode==='call'}><span className="nextChoiceIcon"><PhoneCall size={24}/></span><strong>Request a Call</strong><small>Have a specialist call you at a convenient time.</small><span className="nextChoiceArrow">{mode==='call'?<Check size={18}/>:<ArrowRight size={18}/>}</span></button>
          <button type="button" className={`nextChoice ${mode==='schedule'?'selected':''}`} onClick={()=>setMode('schedule')} aria-pressed={mode==='schedule'}><span className="nextChoiceIcon"><CalendarDays size={24}/></span><strong>Schedule an Appointment</strong><small>Choose a time for a personal mortgage consultation.</small><span className="nextChoiceArrow">{mode==='schedule'?<Check size={18}/>:<ArrowRight size={18}/>}</span></button>
        </div>
        {callPanelVisited&&<section className="nextContactPanel" aria-label="Request a callback" hidden={mode!=='call'}><div className="nextPanelHeader"><div className="nextPanelIcon"><PhoneCall size={24}/></div><div><span className="nextUpper">OPTION 01</span><h3>Let's connect by phone.</h3><p>{formReady?'Complete the HubSpot form below to request a call.':'The HubSpot callback form has been connected, but submissions remain disabled pending final privacy and compliance review.'}</p></div></div>
          {formReady?<HubSpotCallbackEmbed programTitle={programTitle}/>:<><div className="nextDemoNotice"><LockKeyhole size={19}/><div><strong>HubSpot form connected — awaiting approval.</strong><span>Your form's embed code is installed in the website project, but visitors cannot submit information until the website's lead-flow activation flag is enabled following privacy, contact-consent, lender-disclosure and HubSpot-field review.</span></div></div><div className="nextFormPreview"><label>First name <span>(required)</span><input disabled placeholder="First name"/></label><label>Last name <span>(required)</span><input disabled placeholder="Last name"/></label><label>Phone number <span>(required)</span><input disabled placeholder="(555) 123-4567"/></label><label>Email address <span>(required)</span><input disabled placeholder="you@example.com"/></label><label>Preferred callback time<select disabled defaultValue=""><option value="">Select a time preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><div className="nextConsentPlaceholder">Program of interest: <strong>{programTitle}</strong>. The HubSpot form also contains an additional-questions field and contact acknowledgment. All fields and privacy wording require verification before activation.</div><button className="nextSolidButton nextDisabled" type="button" disabled>Request My Call <ArrowRight size={17}/></button></div></>}
        </section>}{mode==='schedule'&&<section className="nextContactPanel" aria-label="Schedule an appointment"><div className="nextPanelHeader"><div className="nextPanelIcon"><CalendarDays size={24}/></div><div><span className="nextUpper">OPTION 02</span><h3>Choose a time that works.</h3><p>Meet with a mortgage professional for a no-obligation conversation about {programTitle}.</p></div></div>
           <div className="nextMeetingFeatures"><span><Clock3 size={18}/> 30-minute conversation</span><span><PhoneCall size={18}/> Phone</span><span><Video size={18}/> Video when available</span></div>
           {meetingReady?<div className="nextConnected"><CalendarDays size={27}/><h4>Ready to schedule</h4><p>See available openings on Michael Ross's connected calendar.</p><a className="nextSolidButton" href={safeLink(meetingLink)} target="_blank" rel="noopener noreferrer">View Available Times <ArrowRight size={17}/></a></div>:<div className="nextCalendarPreview"><div className="nextDemoNotice"><LockKeyhole size={19}/><div><strong>Appointment scheduling is not connected yet.</strong><span>Availability will appear after Michael's calendar and approved HubSpot scheduling link are connected. No appointment can be booked in this preview.</span></div></div><div className="nextSchedulePlaceholder"><CalendarDays size={48}/><strong>Your scheduling calendar will appear here.</strong><span>View real availability and pick a convenient time after activation.</span><button type="button" className="nextSolidButton nextDisabled" disabled>Schedule My Appointment <ArrowRight size={17}/></button></div></div>}
         </section>}
        <div className="nextBelowLinks"><BackToResults/><Link href="/programs"><ArrowLeft size={15}/> Compare other programs</Link></div>
      </div>
      <aside className="nextAside"><div className="nextAsideCard"><span className="nextUpper">WHAT HAPPENS NEXT?</span><h3>One conversation. More clarity.</h3><ul><li><span><Check size={17}/></span><div><strong>Start with your questions</strong><p>Understand program requirements, costs and next steps.</p></div></li><li><span><Check size={17}/></span><div><strong>Speak with an experienced professional</strong><p>Michael Ross reviews inquiries and coordinates with his team.</p></div></li><li><span><Check size={17}/></span><div><strong>Move forward only if you're ready</strong><p>No obligation to apply or proceed.</p></div></li></ul><div className="nextAsideAssurance"><ShieldCheck size={18}/> No credit check to request a conversation</div></div><div className="nextSupportCard"><Headphones size={24}/><div><strong>Your questions are welcome.</strong><p>It's okay to be early in the process—or still comparing VA, USDA and Washington assistance programs.</p></div></div></aside>
    </div></section>
   </main>
   <footer className="guideFooter"><div className="wrap"><Link href="/programs" className="guideFooterBack"><ArrowLeft size={16}/> Explore All Programs</Link><p>{formReady?'Callback requests are handled by the approved HubSpot form.':'Educational preview. The HubSpot callback form is connected but not activated.'} {meetingReady?'Scheduling is available through a connected calendar.':'Appointment scheduling remains disabled until integration and approval.'} No application, credit inquiry, preapproval, or guarantee is provided. Zero down does not necessarily mean zero closing costs. Independent mortgage lead-generation platform; participating lender identity, NMLS disclosures, privacy practices, consent, data security, and any referral arrangement require review before activation.</p><small>© {new Date().getFullYear()} Why Wait? Buy Zero Down. Washington launch.</small></div></footer>
 </div>;
}
