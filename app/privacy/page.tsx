import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft,Home} from 'lucide-react';

export const metadata:Metadata={title:'Privacy Notice | Why Wait? Buy Zero Down',description:'How Why Wait? Buy Zero Down handles requests for calls and mortgage consultations.'};

export default function PrivacyPage(){
  return <div className="privacyPage">
    <header className="header"><div className="wrap nav"><Link className="logo" href="/"><span className="mark"><Home size={22}/></span><span>WHY WAIT<span className="logoAccent">?</span><small>BUY ZERO DOWN</small></span></Link><nav className="nextNav"><Link href="/programs">All Programs</Link><Link href="/next-step?mode=call">Contact Us</Link></nav></div></header>
    <main><div className="wrap privacyIntro"><span>YOUR INFORMATION MATTERS</span><h1>Privacy Notice</h1><p>We believe you should understand what happens to the information you share when you request mortgage guidance or schedule a conversation.</p><p><strong>Last updated:</strong> December 10, 2026</p></div>
      <div className="privacyBody">
        <h2>Who operates this website?</h2>
        <p>Why Wait? Buy Zero Down is an independently operated website initially focused on Washington homebuyers. Michael Ross is the initial contact manager for website inquiries. This site provides mortgage program information and connects interested visitors with participating mortgage professionals; it does not itself approve loans or extend credit.</p>
        <h2>Information you choose to provide</h2>
        <p>When you request a call, you may provide your name, email address, phone number, preferred callback time, mortgage program of interest, and any questions you enter. When you book an appointment, you provide scheduling information requested by the booking service, such as your name and email. Please do not submit Social Security numbers, account details, credit reports, or sensitive documents through these forms.</p>
        <p>The website's short educational questionnaire can be used without submitting personal contact information. Its results are not a credit or eligibility decision.</p>
        <h2>How your information is used</h2>
        <ul><li>To respond to your request for a call or consultation.</li><li>To manage appointment availability, confirmations, and appropriate follow-up.</li><li>To understand which mortgage program you asked about.</li><li>When appropriate to your request, to coordinate with a participating mortgage loan professional who can assist you.</li><li>To maintain the security and operation of the website and its contact services.</li></ul>
        <h2>Services that process your requests</h2>
        <p>The callback form is provided by <a href="https://legal.hubspot.com/privacy-policy" target="_blank" rel="noopener noreferrer">HubSpot</a> and submitted information is stored in the website administrator's HubSpot CRM. Appointment booking is also provided through HubSpot Meetings. HubSpot's hosted tools may use cookies or other necessary technology in accordance with its policies. We have not enabled a separate credit application or document-upload service through this site.</p>
        <h2>Sharing and contact preferences</h2>
        <p>Your information may be reviewed by Michael Ross and shared with a participating mortgage professional to respond to the inquiry you submitted. Do not submit a request if you do not want to be contacted about it. An inquiry does not authorize unrelated promotional communications; any separate marketing opt-in should be clearly distinguished in the form.</p>
        <p>If you want to correct your contact information or ask us to stop contacting you, write to <a href="mailto:metloans@gmail.com">metloans@gmail.com</a>. You can also ask what information has been recorded about your inquiry or request that it be deleted, subject to any applicable legal retention obligations.</p>
        <h2>Security and external links</h2>
        <p>The website links to official mortgage program resources and uses third-party services for contact and scheduling. Their own policies apply when you visit their websites. No transmission or storage method is completely risk-free, so please limit what you send through the forms to basic contact and appointment information.</p>
        <h2>Questions</h2>
        <p>For questions about this notice, contact <a href="mailto:metloans@gmail.com">metloans@gmail.com</a>. Additional state-specific disclosures may apply as this platform expands.</p>
        <p><strong>Important:</strong> Website information is educational, not a mortgage application, preapproval, credit decision or loan commitment. Financing terms and the qualifications of a participating lender must be reviewed separately.</p>
      </div>
    </main>
    <footer className="guideFooter"><div className="wrap"><Link href="/" className="guideFooterBack"><ArrowLeft size={16}/> Back to homepage</Link><small>© {new Date().getFullYear()} Why Wait? Buy Zero Down</small></div></footer>
  </div>
}
