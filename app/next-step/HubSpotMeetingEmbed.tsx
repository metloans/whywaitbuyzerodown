'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,CalendarDays} from 'lucide-react';

// Public, user-provided booking link; never place a private HubSpot token here.
const meetingUrl='https://meetings-na2.hubspot.com/michael-r';

/**
 * HubSpot's standard external-page meeting embed.
 * A direct link is provided as an accessible fallback for browsers that block
 * the hosted iframe or third-party cookies.
 */
export default function HubSpotMeetingEmbed(){
  const root=useRef<HTMLDivElement>(null);
  const [embedError,setEmbedError]=useState(false);
  useEffect(()=>{
    const parent=root.current;
    if(!parent)return;
    const script=document.createElement('script');
    script.src='https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js';
    script.async=true;
    script.onerror=()=>setEmbedError(true);
    parent.appendChild(script);
    return ()=>{
      script.remove();
      const container=parent.querySelector('.meetings-iframe-container');
      // HubSpot inserts an iframe; clear it before a future tab mount.
      if(container)container.replaceChildren();
    };
  },[]);
  return <div ref={root} className="nextHubSpotMeeting" aria-label="Book a home financing consultation">
    <div className="nextBookingIntro"><CalendarDays size={21}/><div><strong>Choose your 30-minute consultation</strong><span>View Michael Ross's available appointment times. Appointments are currently by phone; video appointments may be added later.</span></div></div>
    <div className="meetings-iframe-container nextMeetingsFrame" data-src={`${meetingUrl}?embed=true`}/>
    {embedError&&<p className="nextHubSpotError" role="alert">The calendar couldn't load here. You can still book using the secure scheduling link below.</p>}
    <a className="nextMeetingFallback" href={meetingUrl} target="_blank" rel="noopener noreferrer">Open the appointment calendar in a new tab <ArrowUpRight size={17}/></a>
    <p className="nextPhoneNotice">Phone appointment: HubSpot currently asks for your name and email. If it doesn't ask for your best callback number, please send us a Request a Call form as well, using the same email, so we know where to reach you.</p>
  </div>;
}
