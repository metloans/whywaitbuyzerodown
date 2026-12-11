'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';

// HubSpot supplied public new-form embed; no API tokens are used.
// Re-insert the hosted script on page mount so client-side Next.js navigation
// reinitializes its iframe. This component stays mounted across tab switches.
export default function HubSpotCallbackEmbed({programTitle}:{programTitle:string}) {
  const formHost=useRef<HTMLDivElement>(null);
  const [loadError,setLoadError]=useState(false);
  useEffect(()=>{
    const host=formHost.current;
    if(!host || !host.parentElement) return;
    const script=document.createElement('script');
    script.src='https://js-na2.hsforms.net/forms/embed/248335580.js';
    script.defer=true;
    script.onerror=()=>setLoadError(true);
    host.parentElement.insertBefore(script,host);
    return ()=>{script.remove();host.replaceChildren();};
  },[]);
  return <div className="nextHubSpotLive" aria-label="HubSpot callback request form">
    <div className="nextHubSpotContext">
      <strong>Program you're asking about: {programTitle}</strong>
      <span>Please choose this program in the form if it is not already selected.</span>
    </div>
    {loadError&&<p className="nextHubSpotError" role="alert">The callback form could not load. Please check your connection or browser privacy settings and try again.</p>}
    <div ref={formHost} className="hs-form-frame"
      data-region="na2"
      data-form-id="155b576f-332a-405a-843f-ac7fc3ef32cb"
      data-portal-id="248335580"
    />
    <p className="nextHubSpotDisclosure">Your request is handled through HubSpot by the Why Wait? Buy Zero Down team. Read our privacy notice and the contact-consent information in the form before submitting. Please do not include Social Security numbers, banking information, or financial documents. <Link href="/privacy" className="nextFooterPrivacyLink">Privacy Notice</Link></p>
  </div>;
}
