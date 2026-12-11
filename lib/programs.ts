export type Program = {
  slug: string;
  name: string;
  category: 'Zero-down mortgage' | 'Washington down payment assistance';
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  short: string;
  badge: string;
  heroImage: string;
  stats: {value:string;label:string}[];
  benefits: {title:string;description:string}[];
  introTitle: string;
  intro: string;
  eligibility: string[];
  reviewNote: string;
  detailsTitle: string;
  details: string;
  financialFacts: {label:string;value:string;note:string}[];
  exampleTitle: string;
  example: string;
  steps: {title:string;description:string}[];
  faqs: {question:string;answer:string}[];
  sources: {title:string;url:string}[];
  related: string[];
  note: string;
};
export const programOrder = ['va-zero-down','usda-zero-down','home-advantage','house-key-opportunity','covenant-homeownership'] as const;
export const programs: Record<string,Program> = {
  'va-zero-down': {
    slug:'va-zero-down',name:'VA Home Loans',category:'Zero-down mortgage',eyebrow:'FOR THOSE WHO SERVED',
    title:'Your service earned a benefit. Let it open the door.',accent:'Let it open the door.',
    description:'See how eligible Veterans, service members and certain surviving spouses may purchase a Washington home with no down payment and no monthly mortgage insurance.',
    short:'Potential $0 down financing for eligible military borrowers.',badge:'VA Purchase Loan',
    heroImage:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85',
    stats:[{value:'0%',label:'Possible down payment'},{value:'No PMI',label:'Monthly mortgage insurance'},{value:'Reusable',label:'With eligible entitlement'}],
    benefits:[{title:'Potentially no down payment',description:'An eligible purchase with sufficient entitlement may qualify for no money down if the price does not exceed the appraisal.'},{title:'No monthly mortgage insurance',description:'VA-backed loans do not require recurring PMI or FHA-style MIP.'},{title:'A benefit you may reuse',description:'VA eligibility is not limited to first-time buyers, and entitlement may be restored in qualifying situations.'},{title:'More home choices',description:'Eligible properties can include a single-family home, an approved condominium or an owner-occupied property with up to four units.'}],
    introTitle:'Start with your service. Then look at the home.',
    intro:'A VA Certificate of Eligibility confirms service-based eligibility. A private lender also reviews your credit, income, obligations and the home you want to purchase.',
    eligibility:['Qualifying Veteran, active-duty service member or eligible surviving spouse','VA Certificate of Eligibility (COE) or ability to obtain one','Sufficient entitlement and acceptable lender underwriting','Intend to occupy the property as your primary residence','Property meets applicable VA appraisal and property standards'],
    reviewNote:'A COE is not loan approval. VA itself does not set a universal minimum credit score, but lenders can apply their own requirements.',
    detailsTitle:'Zero down is not the same as zero closing costs.',
    details:'Borrowers may have appraisal, title, prepaid tax and insurance expenses. Many VA purchase borrowers pay a one-time funding fee unless exempt. Certain fees can be paid by the seller, and a non-exempt VA funding fee can generally be financed.',
    financialFacts:[{label:'First use, under 5% down',value:'2.15%',note:'VA purchase funding fee; subject to published rules'},{label:'Subsequent use, under 5% down',value:'3.30%',note:'VA purchase funding fee; subject to published rules'},{label:'Eligible exempt borrowers',value:'0%',note:'No VA funding fee when exemption requirements are met'}],
    exampleTitle:'The VA difference',example:'On a qualifying purchase, the required down payment could be $0. You would still review the Loan Estimate for closing costs, prepaid items and any funding fee. This is not a cost or approval quote.',
    steps:[{title:'Explore your VA benefit',description:'Review your military service history and request a Certificate of Eligibility.'},{title:'Review your finances',description:'A VA-experienced lender checks credit, income, entitlement and an affordable target payment.'},{title:'Shop for a qualifying home',description:'Work with your agent and lender on appraisal and occupancy requirements.'},{title:'Review the Loan Estimate',description:'Understand the VA funding fee, closing costs and cash-to-close before you commit.'}],
    faqs:[{question:'Can I use a VA loan more than once?',answer:'Often, yes. Entitlement may be available or restorable depending on prior use, existing loans and VA rules.'},{question:'Does the VA set a required credit score?',answer:'VA does not establish one universal minimum score. Lenders still evaluate credit and repayment ability and may set overlays.'},{question:'Is VA financing only for a first home?',answer:'No. Eligible borrowers can use the benefit for a later primary-residence purchase, subject to entitlement and lender requirements.'},{question:'Will I need cash at closing?',answer:'Possibly. Zero down does not remove closing costs or prepaid expenses. A lender can evaluate permissible seller credits and other options.'}],
    sources:[{title:'VA purchase loan overview',url:'https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/'},{title:'VA funding fee and closing costs',url:'https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/'}],
    related:['usda-zero-down','home-advantage'],note:'VA loans are offered by approved private lenders and are not guaranteed to every applicant.'
  },
  'usda-zero-down': {
    slug:'usda-zero-down',name:'USDA Zero-Down Home Loans',category:'Zero-down mortgage',eyebrow:'WASHINGTON HOMES, NEW POSSIBILITIES',
    title:'Your next address could come with zero down.',accent:'zero down.',
    description:'USDA Rural Development financing can help eligible buyers purchase homes in qualified rural and some suburban communities - without a required down payment.',
    short:'100% financing may be available in USDA-eligible areas.',badge:'USDA Section 502 Guaranteed',
    heroImage:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85',
    stats:[{value:'100%',label:'Potential financing'},{value:'30-year',label:'Fixed-rate term'},{value:'Location',label:'Property eligibility matters'}],
    benefits:[{title:'No down payment for eligible buyers',description:'The Section 502 Guaranteed program allows 100% financing for qualifying households and properties.'},{title:'More than wide-open farmland',description:'Eligible USDA areas include some communities buyers may consider suburban. The exact address controls.'},{title:'Not limited to first-time buyers',description:'Repeat buyers may qualify if all occupancy, income and financing requirements are met.'},{title:'A predictable payment structure',description:'The guaranteed program generally uses a 30-year fixed-rate mortgage through an approved lender.'}],
    introTitle:'It comes down to the address, income and the loan.',
    intro:'USDA uses property eligibility maps and household income limits. These are different from simple city boundaries and depend on the household and purchase location.',
    eligibility:['Home is in a USDA-designated eligible rural area','Household income does not exceed USDA program limits, generally 115% of area median income','Plan to occupy the home as a primary residence','Meet USDA citizenship or qualifying noncitizen requirements','Demonstrate sufficient income, creditworthiness and ability to repay'],
    reviewNote:'The USDA eligibility map is an initial guide; the final property and household determination happens through program review. Income from non-borrowing household members can matter.',
    detailsTitle:'The down payment may be zero. Other costs still apply.',
    details:'USDA Guaranteed loans generally have an upfront guarantee fee and an annual fee that is collected through monthly payments. Closing costs, taxes, insurance and other expenses also affect affordability.',
    financialFacts:[{label:'Required down payment',value:'As low as $0',note:'For fully eligible applicants and properties'},{label:'Loan structure',value:'30-year fixed',note:'Guaranteed program through a participating lender'},{label:'Program fees',value:'Apply',note:'Upfront guarantee fee and annual fee; verify current amounts'}],
    exampleTitle:'Picture this',example:'A qualifying home in an eligible Washington community might be financed with no down payment. Your total cash-to-close still depends on appraisal, closing costs, fees, taxes, insurance and any permitted credits.',
    steps:[{title:'Check the property area',description:'Look up an address using the official USDA eligibility map.'},{title:'Review household income',description:'Compare household size and total eligible income with USDA area limits.'},{title:'Talk with a participating lender',description:'Confirm credit, debts, payment comfort and loan terms.'},{title:'Shop with a clear budget',description:'Review your Loan Estimate and confirm the property qualifies.'}],
    faqs:[{question:'Does the house have to be on a farm?',answer:'No. USDA eligibility depends on its designated geographic area and property requirements, not on buying farmland.'},{question:'Do I have to be a first-time buyer?',answer:'No. The USDA Guaranteed program does not generally require first-time homebuyer status.'},{question:'Does USDA have mortgage insurance?',answer:'The Guaranteed program uses an upfront guarantee fee and an annual fee, rather than conventional PMI. Both affect loan costs.'},{question:'How do I confirm an address qualifies?',answer:'Use the official USDA property eligibility map, then have your lender verify the final property and program requirements.'}],
    sources:[{title:'USDA Single Family Housing Guaranteed Loan Program',url:'https://www.rd.usda.gov/programs-services/single-family-housing-programs/single-family-housing-guaranteed-loan-program'},{title:'USDA property and income eligibility tool',url:'https://eligibility.sc.egov.usda.gov/eligibility/welcomeAction.do'}],
    related:['va-zero-down','home-advantage'],note:'USDA home loans and guarantees are subject to geographic, household income and lender requirements. Not every rural address is eligible.'
  },
  'home-advantage': {
    slug:'home-advantage',name:'Home Advantage DPA',category:'Washington down payment assistance',eyebrow:'WASHINGTON HOUSING FINANCE COMMISSION',
    title:'Less saved up. More ways to move forward.',accent:'More ways to move forward.',
    description:'Washington Home Advantage combines an eligible first mortgage with a separate 0% interest down payment assistance loan that may help cover the down payment and closing costs.',
    short:'3%, 4%, or 5% assistance options with 0% interest on the second loan.',badge:'WSHFC | Home Advantage',
    heroImage:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85',
    stats:[{value:'3% / 4% / 5%',label:'Available assistance tiers'},{value:'0%',label:'Interest on DPA loan'},{value:'No',label:'First-time buyer requirement'}],
    benefits:[{title:'Help with upfront costs',description:'Assistance funds may be used for eligible down payment and closing costs.'},{title:'Not just for first-time buyers',description:'Home Advantage is available to qualifying repeat buyers purchasing a primary residence.'},{title:'0% interest second mortgage',description:'Certain Home Advantage DPA loans have deferred payments rather than a separate monthly installment.'},{title:'Pair with a first mortgage',description:'A Commission-trained loan officer helps determine eligible first-mortgage and assistance combinations.'}],
    introTitle:'A first mortgage plus a separate assistance loan.',
    intro:'The Home Advantage 0% DPA is a subordinate mortgage, not free cash. The available percentage is based on the gross first-mortgage loan amount, and eligible options depend on your first-mortgage product.',
    eligibility:['Buying an owner-occupied home in Washington','Meet applicable Home Advantage loan and income limits','Commission-sponsored homebuyer education class and certificate','Qualify for a participating first mortgage through a Commission-trained lender','Meet program, property and underwriting requirements'],
    reviewNote:'WSHFC lists a $215,000 statewide Home Advantage income limit. Confirm the limit and eligible assistance tier with your lender when you apply. The 5% DPA tier is restricted to eligible conventional and FHA first mortgages.',
    detailsTitle:'Deferred does not mean forgiven.',
    details:'Home Advantage 0% DPA is a 30-year, 0%-interest second mortgage generally repaid when the property is sold, transferred or refinanced, the first mortgage is paid off, occupancy changes, or the term ends, subject to program documents.',
    financialFacts:[{label:'Assistance amount',value:'3%, 4% or 5%',note:'Of gross first-mortgage amount; program restrictions apply'},{label:'Second-loan interest',value:'0%',note:'On the Home Advantage 0% DPA option'},{label:'Monthly second-loan payment',value:'Deferred',note:'Balance due on specified repayment triggers'}],
    exampleTitle:'Illustrative assistance math',example:'If an eligible first mortgage is $400,000, a 4% DPA tier would equal $16,000 in assistance. That amount is a separate repayable loan, not a grant, and it does not guarantee all closing costs are covered.',
    steps:[{title:'Explore your purchase budget',description:'Review income, savings and how much you want to spend each month.'},{title:'Complete homebuyer education',description:'Attend a qualifying Commission-sponsored class and obtain your certificate.'},{title:'Review first-mortgage choices',description:'A Commission-trained lender reviews which DPA tier can pair with your financing.'},{title:'Understand both loans',description:'Review the first mortgage and the DPA note, including when the assistance must be repaid.'}],
    faqs:[{question:'Is the assistance a grant?',answer:'No. The 0% Home Advantage DPA discussed here is a separate second mortgage with repayment obligations.'},{question:'Do I need to be a first-time buyer?',answer:'No, not for the standard Home Advantage 0% DPA, though other program and loan requirements apply.'},{question:'Can every borrower get 5%?',answer:'No. The 5% DPA option is limited to eligible Home Advantage conventional or FHA first mortgages and other program criteria.'},{question:'Will I have monthly payments on the assistance loan?',answer:'The standard 0% Home Advantage DPA has deferred payments. The balance becomes due when specified events occur; always review the loan documents.'}],
    sources:[{title:'WSHFC Down Payment Assistance',url:'https://heretohome.org/downpayment-assistance/'},{title:'WSHFC current program limits',url:'https://heretohome.org/program-limits/'}],
    related:['house-key-opportunity','covenant-homeownership'],note:'WSHFC programs change; assistance is subject to eligibility, funding and approved first-mortgage combinations.'
  },
  'house-key-opportunity': {
    slug:'house-key-opportunity',name:'House Key Opportunity DPA',category:'Washington down payment assistance',eyebrow:'WASHINGTON HOUSING FINANCE COMMISSION',
    title:'A little more help getting your first set of keys.',accent:'first set of keys.',
    description:'House Key Opportunity pairs eligible Washington home financing with a separate assistance loan of up to $15,000 to help qualified buyers cover down payment and closing costs.',
    short:'Up to $15,000 in deferred 1% simple-interest assistance.',badge:'WSHFC | House Key',
    heroImage:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=85',
    stats:[{value:'Up to $15K',label:'Possible DPA loan'},{value:'1%',label:'Simple-interest rate'},{value:'Deferred',label:'Assistance payments'}],
    benefits:[{title:'Assistance toward purchase costs',description:'Eligible buyers may receive up to $15,000 for down payment and closing costs.'},{title:'A first-buyer pathway',description:'House Key generally serves first-time buyers; certain target-area buyers and eligible Veterans may qualify for exceptions.'},{title:'Deferred second mortgage',description:'The 1% simple-interest assistance loan does not usually require separate monthly payments.'},{title:'Target-area possibilities',description:'Some designated census tracts allow additional eligibility flexibility and different purchase or income limits.'}],
    introTitle:'Designed for qualifying first-time homebuyers.',
    intro:'House Key generally requires first-time homebuyer status, with certain exceptions for qualifying target-area purchases and eligible Veterans. County, household size, purchase price and specific loan limits apply.',
    eligibility:['Meet House Key first-time-buyer rules or a qualifying exception (such as a target-area purchase or certain eligible Veterans)','Purchase an owner-occupied Washington home','Meet county- and household-size-based program income limits','Meet applicable purchase price and approved first-mortgage limits','Complete Commission-sponsored homebuyer education and the required needs assessment (veterans excepted)'],
    reviewNote:'House Key first-mortgage income limits and House Key Opportunity DPA limits are not necessarily the same. A Commission-trained lender must review both, plus target-area and household rules.',
    detailsTitle:'The assistance is a loan, not a gift.',
    details:'The House Key Opportunity DPA described by WSHFC is a 30-year deferred-payment second mortgage at 1% simple interest, typically repaid upon sale, transfer, refinancing, first-mortgage payoff, loss of primary occupancy or the end of the term.',
    financialFacts:[{label:'Maximum DPA',value:'Up to $15,000',note:'Subject to needs assessment and program qualifications'},{label:'Assistance loan interest',value:'1% simple',note:'Interest accrues according to the DPA note'},{label:'Monthly DPA payment',value:'Deferred',note:'Repayment is triggered by specified events'}],
    exampleTitle:'What $15,000 could help cover',example:'If an eligible buyer receives a $15,000 DPA loan, those proceeds may help pay qualifying upfront costs. Actual assistance is determined by program rules and the lender needs assessment; interest and repayment still apply.',
    steps:[{title:'Check first-time/target-area status',description:'Determine whether your homeownership history or purchase location fits House Key.'},{title:'Compare county limits',description:'Review household income, purchase price and other requirements for the property area.'},{title:'Complete education and review need',description:'Take an approved course; lenders complete a needs assessment unless an exception applies.'},{title:'Evaluate the two-loan structure',description:'Review first-mortgage details and the deferred second-mortgage terms.'}],
    faqs:[{question:'Is House Key only for first-time homebuyers?',answer:'Generally, House Key serves first-time buyers, but Commission-designated target-area purchases and certain eligible Veterans may have exceptions. The lender verifies the rules.'},{question:'Is the $15,000 a grant?',answer:'No. House Key Opportunity DPA is generally a 1% simple-interest deferred second mortgage.'},{question:'Do income limits change by county?',answer:'Yes. House Key has limits based on county, household size and sometimes target-area status. The DPA and first mortgage can have distinct limits.'},{question:'Is a needs assessment required?',answer:'Yes, generally. WSHFC provides an exception for military veterans under the House Key DPA rules.'}],
    sources:[{title:'WSHFC DPA program descriptions',url:'https://heretohome.org/downpayment-assistance/'},{title:'WSHFC House Key income and price limits',url:'https://heretohome.org/program-limits/'}],
    related:['home-advantage','covenant-homeownership'],note:'Purchase price ceilings, target areas and program availability must be verified for the specific property and household.'
  },
  'covenant-homeownership': {
    slug:'covenant-homeownership',name:'Covenant Homeownership DPA',category:'Washington down payment assistance',eyebrow:'WASHINGTON HOUSING FINANCE COMMISSION',
    title:'A path forward, rooted in Washington history.',accent:'Washington history.',
    description:'The Covenant Homeownership Program can help eligible first-time Washington homebuyers with documented pre-1968 family roots and other specific program requirements. Funding uses a pre-reservation process, and timing matters.',
    short:'Specialized assistance tied to documented Washington family history and program eligibility.',badge:'WSHFC | Covenant',
    heroImage:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85',
    stats:[{value:'Up to 20%',label:'Eligible down payment'},{value:'$150K cap',label:'On down payment amount'},{value:'0%',label:'Deferred-loan interest'}],
    benefits:[{title:'Meaningful assistance',description:'Eligible buyers may receive up to 20% of the price, not exceeding $150,000 toward down payment, plus eligible customary closing costs.'},{title:'0% interest assistance',description:'The Covenant DPA is a deferred-interest-free subordinate mortgage, not automatically a grant.'},{title:'Possible conditional forgiveness',description:'Some loans may be forgiven later if all program-specific thresholds, occupancy and timing rules are met.'},{title:'Help documenting eligibility',description:'Commission-trained lenders and housing counselors can help with family-history evidence, pre-reservation requirements and education.'}],
    introTitle:'Who the Covenant program is designed to serve.',
    intro:'This specialized state program addresses historical housing discrimination. WSHFC uses a pre-reservation list when demand exceeds funding, so qualified buyers may wait before funds can be reserved. Eligibility and documentation are reviewed by the Commission and a trained lender.',
    eligibility:['Washington resident purchasing an owner-occupied home','First-time homebuyer under Covenant rules (including applicable spouse requirements)','Household income at or below the county limit (generally 120% area median income)','Applicant or a parent, grandparent or great-grandparent lived in Washington before April 1968','The qualifying pre-1968 resident belongs to a group specified in the Covenant program based on historical discrimination, with acceptable supporting documentation'],
    reviewNote:'The groups specified in current program guidance include Black, Hispanic, Native American/Alaska Native, Native Hawaiian or other Pacific Islander, Korean, and Asian Indian. This site does not ask for or determine ancestry or protected traits; only the official Commission process assesses full eligibility.',
    detailsTitle:'Know how the assistance and forgiveness work.',
    details:'Covenant DPA is structured as a 0% interest deferred second mortgage. A sale, transfer, certain refinances, payoff, non-occupancy or the end of the term may trigger repayment. Forgiveness is conditional and requires specific income, loan-servicing, occupancy and first-mortgage status criteria after a minimum holding period; it is not promised to all buyers.',
    financialFacts:[{label:'Potential down payment amount',value:'Up to 20%',note:'Not more than $150,000; eligible closing costs may be additional'},{label:'Interest on DPA',value:'0%',note:'Deferred second mortgage; repayment terms apply'},{label:'Possible forgiveness',value:'Conditional',note:'Not automatic; program rules and 5+ year criteria apply'}],
    exampleTitle:'What the assistance ceiling means',example:'For a $500,000 home, 20% is $100,000. An eligible borrower could be considered for assistance up to program rules, potentially plus eligible closing costs. This is an illustration, not a personal qualification or funding promise.',
    steps:[{title:'Read the program criteria',description:'Check first-time buyer status, Washington residency, income and family history requirements.'},{title:'Gather family records',description:'A trained lender or housing counselor can discuss acceptable records of pre-1968 residence and ancestry.'},{title:'Plan for the pre-reservation wait',description:'Complete WSHFC homebuyer education and obtain required preapproval and family-history review early. Borrowers newly added to the pre-reservation list starting December 1, 2026 who sign the loan documents must complete one-on-one pre-purchase counseling with a HUD-certified agency.'},{title:'Review approval and forgiveness terms',description:'A Commission-trained lender follows pre-reservation and funding procedures; review the DPA note and forgiveness conditions carefully.'}],
    faqs:[{question:'Is Covenant open to every first-time buyer?',answer:'No. It has specific income, residency, historical family connection and documented group eligibility requirements.'},{question:'Is Covenant assistance a grant?',answer:'No. It is initially a deferred second mortgage at 0% interest. Some loans may qualify for forgiveness after meeting all published conditions.'},{question:'Can a great-grandparent establish the pre-1968 connection?',answer:'Yes, WSHFC states the qualifying prior Washington resident may be the buyer, a parent, grandparent or great-grandparent. Documentation and Commission review are required.'},{question:'Is all Covenant assistance forgiven after five years?',answer:'No. Five years is only a minimum period for certain borrowers. Forgiveness is conditional, including income thresholds, occupancy, servicing and first-mortgage standing. WSHFC is not required to forgive the loan.'}],
    sources:[{title:'Covenant Homeownership official program',url:'https://heretohome.org/covenant/'},{title:'Covenant eligibility FAQs',url:'https://heretohome.org/faqs-covenant/'},{title:'WSHFC Covenant program and current county income limits',url:'https://heretohome.org/covenant/'},{title:'WSHFC November 30, 2026 pre-reservation and counseling update',url:'https://heretohome.org/blog/reminder-covenant-dpa-program-updates/'}],
    related:['home-advantage','house-key-opportunity'],note:'The Commission verifies Covenant eligibility. The pre-reservation list may delay access to funding; never assume immediate availability or infer qualification from the website questionnaire.'
  }
};
