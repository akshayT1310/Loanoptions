import { useEffect, useState } from "react";

const PHONE = "+1 3322994135";

const LOAN_TYPES = [
  { id:"personal", title:"Personal Loans", text:"Explore personal loan options.", icon:"user" },
  { id:"auto", title:"Auto Insurance", text:"Compare vehicle coverage options.", icon:"car" },
  { id:"health", title:"Health Insurance", text:"Explore individual and family plans.", icon:"shield" },
  { id:"debt", title:"Debt Consolidation", text:"Review options for managing balances.", icon:"chart" },
  { id:"mortgage", title:"Refinancing / Mortgage", text:"Compare mortgage and refinance options.", icon:"home" },
  { id:"home", title:"Home Protection", text:"Explore home insurance and protection plans.", icon:"home" },
];


const LOAN_DETAILS = {
  personal: {
    title: "Personal Loans",
    accent: "#4b82ff",
    image: "/category-personal.jpg",
    eyebrow: "Flexible financing for everyday goals",
    headline: "Fund what matters most.",
    intro: "Explore personal loan options for planned purchases, travel, medical costs or other personal needs.",
    amount: "$100 – $5,000 (varies by provider)",
    speed: "Varies by lender",
    benefits: [
      "Flexible use of funds",
      "Fixed or variable options may be available",
      "Clear monthly payment options",
      "No-cost comparison to start"
    ],
    questions: [
      "Major purchase",
      "Travel",
      "Wedding",
      "Medical expense",
      "Other personal expense"
    ],
    overviewTitle: "A flexible loan for the goals already on your list",
    overviewText: "A personal loan may help cover a single expense or several planned costs through one repayment. Compare the total cost, interest rate, fees and monthly payment before choosing.",
    benefitDetails: [
      "Use funds for eligible personal needs without a separate project restriction.",
      "Compare fixed payment plans that can make budgeting easier.",
      "Review lenders that offer an amount and term matched to your goal.",
      "Start without obligation and keep control of the final decision."
    ],
    timeline: [
      ["Step 1", "Define your loan need", "Estimate the amount and explain how you plan to use the funds."],
      ["Step 2", "Compare the full cost", "Review APR, lender fees, repayment term and monthly payment together."],
      ["Step 3", "Check repayment terms", "Understand due dates, late fees and early repayment rules before deciding."]
    ],
    terms: [
      "APR and interest cost",
      "Monthly payment amount",
      "Fixed or variable rate",
      "Origination or service fees",
      "Early repayment rules"
    ],
  },

  auto: {
    title: "Auto Insurance",
    accent: "#7957d5",
    image: "/category-auto.jpg",
    eyebrow: "Coverage options for the road ahead",
    headline: "Drive with greater confidence.",
    intro: "Explore auto insurance options for your vehicle and compare coverage types, deductibles and potential premium costs.",
    amount: "Based on vehicle and coverage",
    speed: "Varies by insurer",
    benefits: [
      "Explore liability coverage",
      "Compare comprehensive and collision options",
      "Review deductible choices",
      "Find coverage that fits your vehicle"
    ],
    questions: [
      "Get insurance for a new car",
      "Compare my current policy",
      "Find cheaper coverage",
      "Renew my auto insurance",
      "Insure a used vehicle",
      "Other insurance need"
    ],
    overviewTitle: "Find coverage that fits your vehicle and driving needs",
    overviewText: "Auto insurance options depend on your vehicle, location, driving history and selected coverage. Compare policy limits, deductibles and exclusions before choosing a provider.",
    benefitDetails: [
      "Explore liability protection for eligible vehicle-related claims.",
      "Compare comprehensive and collision coverage where available.",
      "Review deductibles and understand what you may pay out of pocket.",
      "Compare policy features and premiums before selecting coverage."
    ],
    timeline: [
      ["Step 1", "Describe the vehicle", "Gather the vehicle year, make, model and household driver details."],
      ["Step 2", "Review coverage choices", "Compare liability, comprehensive and collision limits and deductibles."],
      ["Step 3", "Confirm policy details", "Check premium, exclusions, start date and final terms with the insurer."]
    ],
    terms: [
      "Liability coverage limits",
      "Comprehensive and collision coverage",
      "Deductible amount",
      "Premium and payment schedule",
      "Exclusions and policy conditions"
    ],
  },

  health: {
    title: "Health Insurance",
    accent: "#16a085",
    image: "/category-health.jpg",
    eyebrow: "Health coverage for life's changing needs",
    headline: "Explore coverage for your next chapter.",
    intro: "Compare health insurance options based on who needs coverage, your preferred benefits and your expected coverage date.",
    amount: "Based on plan and eligibility",
    speed: "Varies by provider and enrollment",
    benefits: [
      "Explore individual and family plans",
      "Compare monthly premiums",
      "Review doctor and hospital networks",
      "Understand deductibles and benefits"
    ],
    questions: [
      "Individual coverage",
      "Family coverage",
      "Coverage for my spouse",
      "Coverage for my children",
      "Replace my current plan",
      "Explore available options"
    ],
    overviewTitle: "Explore health plans that fit your coverage needs",
    overviewText: "Health insurance plans can differ in monthly premiums, deductibles, provider networks and covered services. Compare plan details and eligibility before making an enrollment decision.",
    benefitDetails: [
      "Explore individual, family and other eligible coverage arrangements.",
      "Compare monthly premiums and out-of-pocket expenses.",
      "Review whether preferred doctors and hospitals are in network.",
      "Understand covered services, exclusions and enrollment periods."
    ],
    timeline: [
      ["Step 1", "Identify who needs coverage", "Consider household members, location and when coverage should begin."],
      ["Step 2", "Compare plan details", "Review premiums, deductibles, covered services and provider networks."],
      ["Step 3", "Check enrollment requirements", "Confirm eligibility, enrollment dates and final plan documents."]
    ],
    terms: [
      "Monthly premium",
      "Annual deductible",
      "Copayments and coinsurance",
      "Out-of-pocket maximum",
      "Provider networks and covered services"
    ],
  },

  debt: {
    title: "Debt Consolidation",
    accent: "#ff715b",
    image: "/category-debt.jpg",
    eyebrow: "Bring multiple balances into focus",
    headline: "Make debt easier to manage.",
    intro: "Explore options that may combine eligible debts into one payment and a more structured repayment plan.",
    amount: "Based on eligible debt",
    speed: "Varies by lender",
    benefits: [
      "Compare one-payment options",
      "Review total interest and payoff terms",
      "Explore shorter or longer repayment terms",
      "Understand potential savings"
    ],
    questions: [
      "Credit card debt",
      "Personal loan",
      "Medical bills",
      "Multiple debt types",
      "Other debt"
    ],
    overviewTitle: "One payment plan may make debt easier to understand",
    overviewText: "Debt consolidation replaces several eligible balances with one potential loan. Confirm that the new APR, fees and payment fit your full repayment plan.",
    benefitDetails: [
      "Compare a possible single monthly payment against existing balances.",
      "Review total repayment cost, not only the monthly amount.",
      "Look for terms that support a realistic payoff timeline.",
      "Avoid starting new debt while repaying consolidated balances."
    ],
    timeline: [
      ["Step 1", "List balances and payments", "Identify debt types, approximate balances and current monthly payments."],
      ["Step 2", "Compare consolidation costs", "Check APR, fees, payment schedule and total repayment against current debts."],
      ["Step 3", "Plan the payoff", "Make sure the new term supports your budget and avoid adding new high-cost debt."]
    ],
    terms: [
      "Total balance refinanced",
      "New APR and interest",
      "Monthly payment",
      "Prepayment conditions",
      "Late and returned-payment fees"
    ],
  },

  mortgage: {
    title: "Refinancing / Mortgage",
    accent: "#edaa42",
    image: "/category-mortgage.jpg",
    eyebrow: "Explore mortgage and refinancing options",
    headline: "Make your home financing work harder.",
    intro: "Compare refinancing options for an existing mortgage, including rate, payment and loan-term considerations.",
    amount: "Property and lender based",
    speed: "Varies by lender",
    benefits: [
      "Review refinance eligibility",
      "Compare mortgage refinance options",
      "Review fixed and adjustable rates",
      "Understand monthly payment estimates"
    ],
    questions: [
      "Buy a home",
      "Refinance my existing mortgage",
      "Lower my monthly payment",
      "Explore a better interest rate",
      "Change my loan term",
      "Access home equity",
      "Other mortgage need"
    ],
    overviewTitle: "Review your mortgage refinance options",
    overviewText: "Refinancing replaces your current mortgage with a new loan. Compare the new APR, closing costs, loan term and total interest with your current mortgage before deciding.",
    benefitDetails: [
      "Explore financing options for a home purchase.",
      "Compare refinancing terms with your current mortgage.",
      "Review whether a different loan term changes your total interest cost.",
      "Understand closing costs, lender fees and property-related requirements."
    ],
    timeline: [
      ["Step 1", "Review your mortgage profile", "Gather the current balance, property value and occupancy details."],
      ["Step 2", "Compare refinance costs", "Review APR, new term, monthly payment and estimated closing costs."],
      ["Step 3", "Check the break-even point", "Compare upfront costs with potential payment changes and confirm final terms with a lender."]
    ],
    terms: [
      "Mortgage interest rate and APR",
      "Fixed or adjustable rate",
      "Loan term and remaining balance",
      "Closing costs and lender fees",
      "Property valuation and collateral requirements"
    ],
  },

  home: {
    title: "Home Protection",
    accent: "#14a38b",
    image: "/category-home.jpg",
    eyebrow: "Protection for the place you call home",
    headline: "Explore coverage for your home.",
    intro: "Compare home insurance and protection options based on your property, current coverage and household needs.",
    amount: "Based on property and coverage",
    speed: "Varies by provider",
    benefits: [
      "Protect your home and belongings",
      "Review coverage limits",
      "Understand deductibles and exclusions",
      "Compare premiums and policy conditions"
    ],
    questions: [
      "Kitchen or bathroom renovation",
      "Roof or exterior repair",
      "Heating and cooling systems",
      "Plumbing or electrical issues",
      "Appliance protection",
      "General home maintenance",
      "Other home-related need"
    ],
    overviewTitle: "Find protection that fits your property and household",
    overviewText: "Home insurance options vary by property, location, coverage limits and insurer. Compare deductibles, exclusions, claims conditions and policy details before choosing.",
    benefitDetails: [
      "Review protection for your home and personal property.",
      "Compare coverage limits and deductible options.",
      "Understand exclusions, claims conditions and waiting periods.",
      "Compare policy features and premiums before choosing coverage."
    ],
    timeline: [
      ["Step 1", "Describe the property", "Gather the home location, age, roof age, occupancy and current policy details."],
      ["Step 2", "Review protection details", "Compare dwelling limits, deductibles, covered events, exclusions and claims rules."],
      ["Step 3", "Confirm policy terms", "Check premiums, start date, renewal conditions and final documents with the insurer."]
    ],
    terms: [
      "Dwelling and personal property limits",
      "Deductible amount",
      "Covered perils and exclusions",
      "Claims process and policy conditions",
      "Premiums, renewal and cancellation terms"
    ],
  },
};

const FAQS = [
  ["What categories can I explore?", "The site includes personal loans, auto insurance, health insurance, debt consolidation, mortgage refinancing and home protection."],
  ["Does completing a form submit my information?", "No. This is a demo experience; form responses are not sent to lenders, insurers or other providers."],
  ["Are rates, coverage or approval guaranteed?", "No. Availability, eligibility, costs and terms vary by provider and your circumstances."],
  ["What should I compare?", "For loans, review APR, fees, payment and total repayment cost. For insurance, compare premiums, coverage, deductibles, limits and exclusions."],
  ["Is it free to explore?", "Yes. The demo comparison forms are free to use and create no obligation."],
];

const US_STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","District of Columbia"];
const VEHICLE_MAKES = ["Acura","Alfa Romeo","Audi","BMW","Buick","Cadillac","Chevrolet","Chrysler","Dodge","Ford","GMC","Honda","Hyundai","Jeep","Kia","Lexus","Mazda","Mercedes-Benz","Nissan","Subaru","Tesla","Toyota","Volkswagen","Volvo","Other"];
const VEHICLE_MODELS = {
  Acura:["Integra","TLX","MDX","RDX","Other"], Audi:["A3","A4","A5","A6","Q3","Q5","Q7","Other"],
  BMW:["2 Series","3 Series","5 Series","X1","X3","X5","Other"], Chevrolet:["Equinox","Malibu","Silverado","Tahoe","Traverse","Other"],
  Ford:["Bronco","Escape","Explorer","F-150","Mustang","Other"], Honda:["Accord","Civic","CR-V","HR-V","Pilot","Other"],
  Hyundai:["Elantra","Kona","Palisade","Santa Fe","Tucson","Other"], Jeep:["Compass","Grand Cherokee","Wrangler","Other"],
  Kia:["K5","Sorento","Sportage","Telluride","Other"], Nissan:["Altima","Frontier","Rogue","Sentra","Other"],
  Subaru:["Crosstrek","Forester","Outback","Ascent","Other"], Tesla:["Model 3","Model S","Model X","Model Y","Other"],
  Toyota:["Camry","Corolla","Highlander","RAV4","Tacoma","Other"], Volkswagen:["Atlas","Golf","ID.4","Jetta","Tiguan","Other"],
  Other:["Other"],
};
const years = Array.from({length:37},(_,index)=>String(new Date().getFullYear()+1-index));
const field=(name,label,type="select",options=[],optional=false)=>({name,label,type,options,optional});
const question=(heading,description,fields,condition)=>({heading,description,fields,condition});
const FORM_SCHEMAS = {
  personal:[
    question("How much cash do you need?","Choose the amount closest to what you need.",[field("loan_amount","Loan amount","select",["$100","$500","$1,000","$5,000","$10,000"])]),
    question("How do you earn your income?","Select your primary income source.",[field("income_source","Income source","select",["Employment","Self-employment","Social Security","Disability benefits","Retirement","Unemployment benefits","Other"])]),
    question("Employer details","Self-employed or no employer? Leave these optional fields blank.",[field("employer_name","Employer name","text",[],true),field("job_title","Job title","text",[],true),field("employer_phone","Employer phone","tel",[],true)]),
    question("How often do you get paid?","",[field("pay_frequency","Pay frequency","select",["Weekly","Every two weeks","Twice a month","Monthly","Other"])]),
    question("Your next paydays","Choose your next scheduled payday and the following payday.",[field("next_payday","Next payday","date"),field("next_payday_2","Following payday","date")]),
    question("Do you have direct deposit?","",[field("direct_deposit","Direct deposit","select",["Yes","No","Not sure"])]),
    question("How would you use the funds?","",[field("funds_use","Planned use","select",["Bills or utilities","Emergency expense","Car or transportation","Medical expense","Rent or housing","Debt consolidation","Other"])]),
    question("Your credit profile","An estimate is okay.",[field("credit_card_debt","Do you owe $10,000 or more in credit card debt?","select",["Yes","No","Prefer not to say"]),field("credit_score","Approximate credit score range","select",["Below 580","580–619","620–679","680–719","720 or above","Not sure"])]),
    question("Vehicle ownership","",[field("vehicle_registered","Do you have a vehicle registered in your name?","select",["Yes","No"])]),
    question("Vehicle loan status","",[field("vehicle_paid_off","Is the vehicle paid off?","select",["Yes","No","Not applicable"])]),
    question("Housing status","",[field("housing_status","Do you own or rent your home?","select",["Own","Rent","Live with family","Other"])]),
    question("Driver’s license details","Do not enter a driver’s-license number.",[field("has_valid_license","Do you have a valid driver’s license?","select",["Yes","No","Prefer not to say"]),field("license_state","State on your driver’s license","state",[],true)]),
    question("Time at your address","",[field("time_at_address","How long have you lived at this address?","select",["Less than 6 months","6–12 months","1–2 years","3–5 years","More than 5 years"])]),
    question("Military service","",[field("military_service","Are you currently serving in the military?","select",["Yes","No","Prefer not to say"])]),
    question("Personal information","Enter contact details where you can be reached.",[field("full_name","Full name","text"),field("email","Email address","email"),field("phone","Phone number","tel")]),
    question("Address details","Enter your current residential address.",[field("street_address","Street address","text"),field("address_line_2","Apartment, suite, etc.","text",[],true),field("city","City","text"),field("state","State","state"),field("zip","ZIP code","zip")]),
    question("Bank account details","This form only asks for account type. Never enter account or routing numbers.",[field("bank_account_type","Bank account type","select",["Checking","Savings","Prepaid account","I do not have one","Not sure"]),field("human_check","I’m not a bot (demo check only)","checkbox")]),
  ],
  auto:[
    question("How many vehicles do you have?","",[field("vehicle_count","Number of vehicles","choiceCards",["1","2","3+"])]),
    question("What year is your primary vehicle?","Choose the model year.",[field("vehicle_year","Vehicle year","select",years)]),
    question("Select your vehicle make","",[field("vehicle_make","Vehicle make","select",VEHICLE_MAKES)]),
    question("Select your vehicle model","Choose a make first to see available models.",[field("vehicle_model","Vehicle model","vehicleModel")]),
    question("Do you have active insurance for this vehicle?","",[field("current_insurance","Current insurance","choiceCards",["Yes","No"])]),
    question("Who is your current insurance provider?","",[field("current_carrier","Current carrier","select",["21st Century","AAA","Allstate","American Family","Auto-Owners","Farmers","GEICO","Liberty Mutual","Nationwide","Progressive","State Farm","Travelers","USAA","Other","Not sure"])],{field:"current_insurance",equals:"Yes"}),
    question("How long have you been insured?","",[field("insurance_duration","Insurance duration","choiceCards",["5 Years or More","2–5 Years","1–2 Years","6 Months to a Year","Less than 6 Months"])],{field:"current_insurance",equals:"Yes"}),
    question("What is your current credit rating?","Optional.",[field("credit_rating","Credit rating","choiceCards",["Excellent (720+)","Good (680–719)","Fair/Average (580–679)","Poor (below 580)","Not Sure"],true)]),
    question("Driver’s license status","Do not enter a driver’s-license or ID number.",[field("license_status","License status","select",["Active","Suspended","Probation","Restricted","Learner","Temporary","Revoked","Prefer not to say"])]),
    question("Where do you park your vehicle?","",[field("parking_location","Parking location","choiceCards",["Driveway","Parking garage","Parking lot","Private garage","Street","Other"])]),
    question("Accidents or claims","",[field("recent_accidents","Any accidents or claims in the past 3 years?","choiceCards",["Yes","No","Prefer not to say"])]),
    question("SR-22 filing","",[field("sr22_required","Have you been required to file an SR-22?","choiceCards",["Yes","No","Not sure"])]),
    question("Housing status","",[field("housing_status","Do you own or rent your home?","choiceCards",["Own","Rent","Other"])]),
    question("Household details","",[field("household_drivers","Number of drivers in your household","select",["1","2","3 or more"])]),
    question("License and household details","We ask only for the state on your license—not the license number.",[field("license_state","Driver’s license state","state",[],true),field("military_service","Are you currently serving in the military?","choiceCards",["Yes","No","Prefer not to say"])]),
    question("Address details","Enter your current residential address.",[field("street_address","Address","text"),field("address_line_2","Address line 2","text",[],true),field("state","State","state"),field("city","City","text"),field("zip","ZIP code","zip")]),
    question("Personal information","Date of birth is optional.",[field("first_name","First name","text"),field("last_name","Last name","text"),field("email","Email","email"),field("phone","Phone","tel"),field("date_of_birth","Date of birth","date",[],true)]),
    question("When do you need coverage?","A quote or rate is not guaranteed.",[field("start_date","Coverage start","select",["As soon as possible","Within 30 days","Later","Just comparing"])]),
  ],
  health:[
    question("Who needs coverage?","",[field("coverage_for","Coverage for","select",["Just me","Me and spouse","Family","Other"]),field("coverage_start","When do you need coverage?","select",["As soon as possible","Within 30 days","Later","Just comparing"]),field("contact_time","Best time to contact you","select",["Morning","Afternoon","Evening","Any time"])]),
    question("Where do you live?","Used to look at local plan availability.",[field("street_address","Street address","text"),field("city","City","text"),field("state","State","state"),field("zip","ZIP code","zip")]),
    question("Personal information","",[field("first_name","First name","text"),field("last_name","Last name","text"),field("email","Email address","email"),field("phone","Phone number","tel")]),
  ],
  debt:[
    question("Tell us about your debt","",[field("debt_types","What types of debt are you looking to manage?","select",["Credit cards","Personal loans","Medical bills","Student loans","Several types","Other"]),field("total_debt","About how much debt are you considering?","select",["Under $5,000","$5,000–$9,999","$10,000–$19,999","$20,000–$49,999","$50,000 or more","Not sure"]),field("monthly_payments","Monthly payments toward these debts","select",["Under $250","$250–$499","$500–$999","$1,000 or more","Not sure"])]),
    question("Your consolidation goals","",[field("consolidation_goal","What would you most like to understand?","select",["Simplifying monthly payments","Exploring a different interest rate","Understanding repayment options","Comparing my options","Other"]),field("credit_range","Estimated credit score range (optional)","select",["Below 580","580–619","620–679","680–719","720 or above","Not sure","Prefer not to say"],true),field("timeline","When are you hoping to explore options?","select",["As soon as possible","Within 30 days","Later","Just researching"])]),
    question("Where are you located?","",[field("state","State","state"),field("zip","ZIP code","zip")]),
    question("Contact information","",[field("first_name","First name","text"),field("last_name","Last name","text"),field("email","Email address","email"),field("phone","Phone number","tel")]),
  ],
  mortgage:[
    question("Tell us about your property","",[field("property_type","What type of property is your mortgage for?","select",["Single-family home","Condo","Townhouse","Manufactured home","Other"]),field("occupancy","How is the property used?","select",["Primary residence","Second home","Rental property"])]),
    question("Mortgage and home value","",[field("mortgage_balance","About how much is left on your mortgage?","select",["Under $100,000","$100,000–$249,999","$250,000–$499,999","$500,000 or more","Not sure"]),field("home_value","About how much is the property worth?","select",["Under $200,000","$200,000–$399,999","$400,000–$699,999","$700,000 or more","Not sure"]),field("current_rate","Current mortgage interest rate (optional)","select",["Below 3%","3%–3.99%","4%–4.99%","5%–5.99%","6% or higher","Not sure","Prefer not to say"],true)]),
    question("What is your refinancing goal?","",[field("refinance_goal","Main reason for exploring refinancing","select",["Explore a lower monthly payment","Review my interest rate","Change my loan term","Access home equity","Compare options","Other"]),field("timeline","When are you hoping to explore options?","select",["As soon as possible","Within 30 days","Later","Just researching"])]),
    question("Property location","",[field("state","State","state"),field("zip","Property ZIP code","zip")]),
    question("Contact information","",[field("first_name","First name","text"),field("last_name","Last name","text"),field("email","Email address","email"),field("phone","Phone number","tel")]),
  ],
  home:[
    question("Tell us about your home","",[field("property_type","Property type","select",["Single-family home","Condo","Townhouse","Manufactured home","Other"]),field("occupancy","How is the property occupied?","select",["Primary residence","Second home","Rental property","Vacant"]),field("ownership","Do you own the property?","select",["Yes","No","Buying now"])]),
    question("Property details","",[field("year_built","Approximate year built","number"),field("home_value","Estimated home value","select",["Under $150,000","$150,000–$300,000","$300,001–$500,000","Over $500,000","Not sure"]),field("roof_age","Approximate roof age","select",["0–5 years","6–10 years","11–15 years","Over 15 years","Not sure"])]),
    question("Current protection","",[field("current_policy","Currently insured?","select",["Yes","No"]),field("current_carrier","Current insurer (optional)","text",[],true),field("claims","Any property claims in the last 5 years?","select",["Yes","No","Prefer not to say"])]),
    question("Coverage preferences","",[field("coverage_start","When should coverage start?","select",["As soon as possible","Within 30 days","Later","Just comparing"]),field("mortgage","Is there a mortgage on the property?","select",["Yes","No"]),field("best_time","Best time to contact you","select",["Morning","Afternoon","Evening","Any time"]),field("comments","Additional details (optional)","textarea",[],true)]),
    question("Property location","",[field("zip","Property ZIP code","zip"),field("state","State","state")]),
    question("Contact information","",[field("first_name","First name","text"),field("last_name","Last name","text"),field("email","Email address","email"),field("phone","Phone number","tel")]),
  ],
};

function Icon({ type, size=24 }) {
  const paths = {
    user:"M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    chart:"M3 3v18h18M7 16l4-5 3 3 5-7",
    home:"m3 11 9-8 9 8M5 10v10h14V10M9 20v-6h6v6",
    car:"M5 17h14l1-5-2-4H6l-2 4v5Zm1 0v2m12-2v2M7 12h10",
    briefcase:"M3 7h18v12H3V7Zm5 0V5h8v2M3 12h18M10 12v2h4v-2",
    card:"M3 5h18v14H3V5Zm0 4h18M7 15h4",
    shield:"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-7 2 2 4-4",
    phone:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.9L7.1 10.5a16 16 0 0 0 6.4 6.4l1.9-1.9a2 2 0 0 1 1.9-.6l3 .5a2 2 0 0 1 1.7 2Z",
    arrow:"M5 12h14m-5-5 5 5-5 5",
    check:"M20 6 9 17l-5-5",
    lock:"M5 10h14v11H5V10Zm3 0V7a4 4 0 0 1 8 0v3",
    clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]}/></svg>;
}

function Brand({ onClick, light=false }) {
  return <button className={`brand ${light?"brand-light":""}`} onClick={onClick} aria-label="BestLoan home">
    <span className="brand-symbol"><Icon type="chart" size={25}/></span>
    <span className="brand-name">BEST<span>LOAN</span></span>
  </button>;
}

function Header({ go }) {
  return <header>
    <div className="wrap header-inner">
      <Brand onClick={()=>go("home")}/>
      <p className="header-promise">Free – No Obligation – Compare Categories</p>
      <a className="header-phone" href={`tel:${PHONE}`}><Icon type="phone" size={18}/>{PHONE.replace("1-","")}</a>
    </div>
  </header>;
}

function Hero({ go }) {
  return <section className="hero" id="app">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="kicker-dot"></span> Free comparison experience</div>
        <h1>Find options for your next <span>decision.</span></h1>
        <p>Explore six focused categories, with clear information and questions tailored to what you need.</p>
        <div className="hero-actions">
          <button className="hero-primary" onClick={()=>go("apply")}>See My Options <Icon type="arrow" size={18}/></button>
          <span>Choose a category to get started</span>
        </div>
        <div className="hero-trust">
          <div><Icon type="lock" size={16}/><span><b>Demo form</b><small>No data is submitted</small></span></div>
          <div><Icon type="clock" size={16}/><span><b>Guided</b><small>Questions by category</small></span></div>
        </div>
      </div>
      <div className="hero-panel">
        <div className="match-header"><span>01</span><div><b>Choose your goal</b><small>Select the closest match</small></div></div>
        <h2>What would you like to explore?</h2>
        <div className="hero-options">
          {LOAN_TYPES.slice(0,4).map(loan=>(
            <button key={loan.id} onClick={()=>go(`loan-${loan.id}`,loan.title)}>
              <span className="option-icon"><Icon type={loan.icon} size={22}/></span>
              <span><strong>{loan.title}</strong><small>{loan.text}</small></span>
              <Icon type="arrow" size={17}/>
            </button>
          ))}
        </div>
        <button className="show-more" onClick={()=>go("apply")}>View all categories <Icon type="arrow" size={16}/></button>
      </div>
    </div>
  </section>;
}

function ProofBar() {
  return <div className="proof-bar"><div className="wrap"><b>Free to explore</b><span>Category-specific information</span><i></i><span><strong>No provider submission</strong></span></div></div>;
}

function BenefitCards() {
  const cards=[
    ["Explore by Category","Start with a personal loan, insurance, mortgage or home protection category.", "chart"],
    ["Category-Specific Forms","Answer questions relevant to the type of option you want to explore.", "shield"],
    ["Clear Comparison Factors","Review important terms, costs, coverage and exclusions before choosing.", "check"],
  ];
  return <section className="benefits"><div className="wrap benefit-grid">
    {cards.map(([title,text,icon])=><article key={title}><span><Icon type={icon} size={27}/></span><h3>{title}</h3><p>{text}</p></article>)}
  </div></section>;
}

function FeatureSections({ go }) {
  return <>
    <section className="feature-section"><div className="wrap feature-grid">
      <div className="feature-visual visual-one feature-photo">
        <img src="/category-personal.jpg" alt="Personal loan information and planning" loading="lazy"/>
        <div className="feature-photo-card">
          <span>PERSONAL LOAN CHECKLIST</span><h3>Compare the full cost</h3>
          <ul><li>APR and lender fees</li><li>Repayment term</li><li>Monthly payment</li><li>Total repayment</li></ul>
        </div>
        <small className="feature-photo-note">Loan terms vary by provider</small>
      </div>
      <div className="feature-copy"><span>Personal loans</span><h2>Know what matters before deciding.</h2><p>A lower monthly payment does not always mean a lower total cost. Review the annual percentage rate (APR), fees and repayment term together.</p>
        <ul><li><Icon type="check" size={16}/> Compare APR and fees</li><li><Icon type="check" size={16}/> Check the repayment timeline</li><li><Icon type="check" size={16}/> Review total cost before accepting</li></ul></div>
    </div></section>
    <section className="feature-section light"><div className="wrap feature-grid reverse">
      <div className="feature-copy"><span>Insurance and protection</span><h2>Look beyond the premium.</h2><p>Compare what a policy covers as well as what it costs. Limits, deductibles, exclusions and provider networks can change how useful a plan is.</p>
        <ul><li><Icon type="check" size={16}/> Check coverage limits</li><li><Icon type="check" size={16}/> Compare deductibles and premiums</li><li><Icon type="check" size={16}/> Read exclusions and conditions</li></ul></div>
      <div className="feature-visual visual-two feature-photo feature-health">
        <img src="/category-health.jpg" alt="Health insurance information and coverage" loading="lazy"/>
        <div className="feature-photo-card">
          <span>INSURANCE CHECKLIST</span><h3>Understand your coverage</h3>
          <ul><li>Premium and deductible</li><li>Coverage limits</li><li>Provider network</li><li>Exclusions and waiting periods</li></ul>
        </div>
        <small className="feature-photo-note">Coverage varies by plan and provider</small>
      </div>
    </div></section>
  </>;
}

function LoanGrid({ go }) {
  return <section className="section category-directory"><div className="wrap"><div className="section-heading"><h2>Explore categories</h2><p>Choose a category to see a dedicated information page and form.</p></div>
    <div className="loan-grid">{LOAN_TYPES.map(loan=><button className="loan-card" key={loan.id} onClick={()=>go(`loan-${loan.id}`,loan.title)}>
      <span><Icon type={loan.icon} size={27}/></span><div><h3>{loan.title}</h3><p>{loan.text}</p></div><Icon type="arrow" size={18}/>
    </button>)}</div>
  </div></section>;
}

function HowItWorks({ go }) {
  const steps=[
    ["1","Choose a Category","Select the loan, insurance or protection topic you want to explore."],
    ["2","Answer Relevant Questions","Each category has a separate form with related questions."],
    ["3","Review Key Details","Compare costs, coverage and terms with a provider."],
  ];
  return <section className="how"><div className="wrap"><h2>How It Works</h2><div className="steps">
    {steps.map(([n,t,p])=><article key={n}><div className="step-num">{n}</div><h3>{t}</h3><p>{p}</p></article>)}
  </div></div></section>;
}

function Savings({ go }) {
  const rows=[["Total cost","For loans, compare APR, fees and total repayment. For insurance, compare the premium with coverage."],["Coverage and limits","Check what is included, policy limits, exclusions and any waiting periods."],["Monthly budget","Review payments, deductibles and out-of-pocket costs against your budget."],["Eligibility and timing","Requirements, available options and processing times vary by provider."]];
  return <><section className="section savings"><div className="wrap"><div className="section-heading"><h2>Compare what matters</h2><p>There is no one-size-fits-all option. Review the details that fit your needs.</p></div>
    <div className="comparison-factor-grid">{rows.map(([name,text])=><article key={name}><h3>{name}</h3><p>{text}</p></article>)}</div>
  </div></section>
  <section className="comparison-cta"><div className="wrap"><h2>Explore a category-specific form</h2><p>Choose a topic and review relevant questions and information.</p><button onClick={()=>go("apply")}>Explore Categories <Icon type="arrow" size={18}/></button></div></section></>;
}

function Stats() {
  return <section className="stats"><div className="wrap"><h2>Built Around a Better Comparison</h2><div className="stat-grid">
    {[["6","Categories to explore"],["6","Category-specific forms"],["$0","Cost to use the demo"],["0","Provider submissions"]].map(([n,t])=><div key={t}><b>{n}</b><span>{t}</span></div>)}
  </div><small>This site is a demo experience. It does not submit applications or provide quotes.</small></div></section>;
}

function FAQ() {
  const [open,setOpen]=useState(0);
  return <section className="faq"><div className="wrap"><h2>Frequently Asked Questions</h2><div className="faq-list">
    {FAQS.map(([q,a],i)=><article className={open===i?"open":""} key={q}><button onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><b>{open===i?"−":"+"}</b></button>{open===i&&<p>{a}</p>}</article>)}
  </div></div></section>;
}

function FinalCTA({ go }) {
  return <section className="final-cta"><div className="wrap"><h2>Explore your next step with confidence.</h2><p>Choose from six categories and review information tailored to your topic.</p><button onClick={()=>go("apply")}>Explore Categories <Icon type="arrow" size={18}/></button></div></section>;
}

function Footer({ go }) {
  return <footer><div className="wrap"><p>This website is a demo comparison experience, not a lender, insurer, financial advisor or provider. Forms do not submit applications or generate quotes. Availability, eligibility and terms vary by provider.</p>
    <nav><button onClick={()=>go("terms")}>Terms &amp; Conditions</button><button onClick={()=>go("privacy")}>Privacy Policy</button><button onClick={()=>go("contact")}>Contact Us</button></nav>
    <p>© {new Date().getFullYear()} bestloansite.com. All rights reserved.</p>
  </div></footer>;
}

function CategoryPage({ category, go }) {
  const detail = LOAN_DETAILS[category];
  if (!detail) return null;
  const isInsurance = ["auto","health","home"].includes(category);
  return <>
    <section className="category-page">
      <div className="wrap category-layout">
        <div className="category-copy">
          <span className="category-eyebrow">{detail.eyebrow}</span>
          <h1>{detail.headline}</h1>
          <p>{detail.intro}</p>
        </div>
        <div className="category-form">
          <div className="category-form-heading">
            <span><Icon type="lock" size={15}/> Free comparison</span>
            <button onClick={()=>go("home")} aria-label="Close comparison">×</button>
          </div>
          <ApplyFlow initial={detail.title} categoryMode onCategoryClose={()=>go("home")}/>
        </div>
      </div>
    </section>

    <section className="category-overview">
      <div className="wrap category-overview-grid">
        <div className="category-photo" style={{"--category-accent":detail.accent,"--category-image":`url("${detail.image}")`}} aria-label={`${detail.title} information`}>
          <div className="category-photo-shade"></div>
          <div className="photo-badge"><span>YOUR GOAL</span><b>{detail.title.replace(" Loans","").replace(" Loan","")}</b></div>
          <div className="photo-summary"><span>Start by reviewing</span><strong>{detail.terms[0]}</strong></div>
        </div>
        <div className="category-overview-copy">
          <span>{isInsurance?"About this coverage":"About this option"}</span>
          <h2>{detail.overviewTitle}</h2>
          <p>{detail.overviewText}</p>
          <div className="category-metrics">
            <div><small>{isInsurance?"Coverage basis":"Typical amount"}</small><strong>{detail.amount}</strong></div>
            <div><small>Typical timing</small><strong><span className="metric-dot"></span>{detail.speed}</strong></div>
          </div>
        </div>
      </div>
    </section>

    <section className="category-benefit-section">
      <div className="wrap">
        <div className="category-section-heading"><span>What to consider</span><h2>Key benefits and features</h2></div>
        <div className="category-benefit-grid">
          {detail.benefits.map((item,index)=><article key={item}><b>0{index+1}</b><Icon type={index%2?"chart":"check"} size={24}/><h3>{item}</h3><p>{detail.benefitDetails[index]}</p></article>)}
        </div>
      </div>
    </section>

    <section className="category-timeline-section">
      <div className="wrap">
        <div className="category-section-heading centered"><span>Your path forward</span><h2>How to compare {detail.title.toLowerCase()}</h2><p>Use these steps as a guide; eligibility and timing vary by provider.</p></div>
        <div className="category-timeline">
          {detail.timeline.map(([step,title,text])=><article key={step}><span>{step}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>

    <section className="category-terms-section">
      <div className="wrap category-terms-grid">
        <div><span>Understand the details</span><h2>{isInsurance?"Terms to review before choosing coverage":"Terms to review before borrowing"}</h2><p className="category-terms-intro">Compare these items against your current policy, loan or budget before making a decision.</p></div>
        <div className="category-term-list">
          {detail.terms.map(item=><div key={item}><Icon type="check" size={16}/><span>{item}</span></div>)}
        </div>
      </div>
    </section>

    <section className="category-final-section">
      <div className="wrap category-final-card">
        <div><span>{detail.title}</span><h2>Ready to explore your options?</h2><p>Complete the category-specific form to review possible next steps.</p></div>
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Start Comparison <Icon type="arrow" size={18}/></button>
      </div>
    </section>
  </>;
}

function ApplyFlow({ initial="", categoryMode=false, onCategoryClose=()=>{} }) {
  const [step,setStep]=useState(categoryMode||Boolean(initial)?1:0);
  const [purpose,setPurpose]=useState(initial);
  const [form,setForm]=useState({});
  const [error,setError]=useState("");
  const [done,setDone]=useState(false);
  useEffect(()=>{
    setStep(categoryMode||Boolean(initial)?1:0);
    setPurpose(initial);
    setForm({});
    setError("");
    setDone(false);
  },[initial,categoryMode]);
  const category = LOAN_TYPES.find(item=>item.title===purpose);
  const schema = category ? FORM_SCHEMAS[category.id] : null;
  const visibleSteps = schema ? schema.filter(item=>!item.condition||form[item.condition.field]===item.condition.equals) : [];
  const currentStep=visibleSteps[step-1];
  const visibleFields=currentStep ? currentStep.fields : [];
  const validateStep=()=>{
    for(const item of visibleFields){
      const value=form[item.name];
      if(item.optional)continue;
      if(item.type==="checkbox"&&value!==true)return "Please confirm the checkbox to continue.";
      if(item.type!=="checkbox"&&(value===undefined||String(value).trim()===""))return `Please complete “${item.label}”.`;
      if(item.type==="zip"&&!/^\d{5}$/.test(value))return "Enter a valid 5-digit ZIP code.";
      if(item.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return "Enter a valid email address.";
    }
    return "";
  };
  const next=()=>{
    setError("");
    if(!schema){
      if(!purpose){setError("Please choose a category.");return;}
      setStep(1);return;
    }
    const validationError=validateStep();
    if(validationError){setError(validationError);return;}
    if(step>=visibleSteps.length){setDone(true);return;}
    setStep(step+1);
  };
  const updateValue=(item,value)=>{
    const nextValue=item.type==="zip"?value.replace(/\D/g,"").slice(0,5):value;
    setForm(previous=>({...previous,[item.name]:nextValue,...(item.name==="vehicle_make"?{vehicle_model:""}:{})}));
    setError("");
  };
  const renderField=item=>{
    const value=form[item.name]??"";
    if(item.type==="checkbox")return <label className="schema-checkbox" key={item.name}><input type="checkbox" checked={Boolean(value)} onChange={event=>updateValue(item,event.target.checked)}/><span>{item.label}</span></label>;
    if(item.type==="choiceCards"){
      return <fieldset className="schema-field schema-choice-field" key={item.name}><legend>{item.label}{item.optional?" (optional)":""}</legend><div className="schema-choice-grid">{item.options.map(option=><button type="button" key={option} className={value===option?"selected":""} onClick={()=>updateValue(item,option)}>{option}</button>)}</div></fieldset>;
    }
    if(item.type==="textarea")return <label className="schema-field" key={item.name}><span>{item.label}{item.optional?" (optional)":""}</span><textarea rows="3" value={value} onChange={event=>updateValue(item,event.target.value)}/></label>;
    if(item.type==="select"||item.type==="state"||item.type==="vehicleModel"){
      const options=item.type==="state"?US_STATES:item.type==="vehicleModel"?(VEHICLE_MODELS[form.vehicle_make]||(form.vehicle_make?["Other"]:["Select a make first"])):item.options;
      return <label className="schema-field" key={item.name}><span>{item.label}{item.optional?" (optional)":""}</span><select value={value} onChange={event=>updateValue(item,event.target.value)}><option value="">Select an option</option>{options.map(option=><option key={option} value={option}>{option}</option>)}</select></label>;
    }
    return <label className="schema-field" key={item.name}><span>{item.label}{item.optional?" (optional)":""}</span><input type={item.type==="zip"?"text":item.type} inputMode={item.type==="zip"?"numeric":undefined} maxLength={item.type==="zip"?5:undefined} value={value} onChange={event=>updateValue(item,event.target.value)}/></label>;
  };

  if(done)return <div className="apply-card done"><span><Icon type="check" size={38}/></span><h2>Let's Find Your Options</h2><p>This is a demo form. Your information has not been submitted to an insurer or lender.</p></div>;
  if(!categoryMode&&!schema)return <div className="apply-card"><h2>Choose a category</h2><p className="step-helper">Select a category to start its tailored form.</p><div className="apply-grid">{LOAN_TYPES.map(item=><button type="button" key={item.id} className={purpose===item.title?"selected":""} onClick={()=>{setPurpose(item.title);setStep(1);setError("");}}><Icon type={item.icon}/>{item.title}<Icon type="arrow" size={16}/></button>)}</div></div>;
  if(!currentStep)return null;
  const progressStep=step;
  const progressTotal=visibleSteps.length;
  return <div className="apply-card"><div className="progress"><span>Step {progressStep} of {progressTotal}</span><i><em style={{width:`${(progressStep/progressTotal)*100}%`}}></em></i></div>
    <h2>{currentStep.heading}</h2>{currentStep.description&&<p className="step-helper">{currentStep.description}</p>}
    <div className="schema-fields">{visibleFields.map(renderField)}</div>
    {error&&<p className="form-error" role="alert">{error}</p>}
    <div className="apply-nav">{step>1?<button onClick={()=>setStep(step-1)}>← Back</button>:categoryMode?<button onClick={onCategoryClose}>← Close</button>:<span/>}<button className="next" onClick={next}>{step===progressTotal?"Finish":"Continue"} <Icon type="arrow" size={17}/></button></div>
  </div>;
}

export default function App() {
  const [page,setPage]=useState("home");
  const [initial,setInitial]=useState("");
  const go=(next,loan="")=>{
    setPage(next);
    if(loan)setInitial(loan);
    else if(next==="apply")setInitial("");
    window.history.pushState({page:next},"",next==="home"?"#home":`#${next}`);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  useEffect(()=>{
    const syncRoute=()=>{
      const route=window.location.hash.replace("#","");
      if(!route||route==="home"){setPage("home");return;}
      setPage(route);
      if(route.startsWith("loan-")){
        const category=LOAN_DETAILS[route.replace("loan-","")];
        if(category)setInitial(category.title);
      }
      window.scrollTo({top:0,behavior:"auto"});
    };
    syncRoute();
    window.addEventListener("popstate",syncRoute);
    window.addEventListener("hashchange",syncRoute);
    return ()=>{
      window.removeEventListener("popstate",syncRoute);
      window.removeEventListener("hashchange",syncRoute);
    };
  },[]);

  return <>
    <Header go={go}/>
    <main>
      {page==="home"&&<><Hero go={go}/><ProofBar/><BenefitCards/><FeatureSections go={go}/><LoanGrid go={go}/><HowItWorks go={go}/><Savings go={go}/><Stats/><FAQ/><FinalCTA go={go}/></>}
      {page.startsWith("loan-")&&<CategoryPage category={page.replace("loan-","")} go={go}/>}
      {page==="apply"&&<section className="apply-page"><div className="wrap apply-layout"><div className="apply-intro"><span>PERSONALIZED BY CATEGORY</span><h1>Start with what you need.</h1><p>Choose a category to open its own form and relevant information sections.</p><ul><li><Icon type="check" size={17}/> Six focused categories</li><li><Icon type="check" size={17}/> Questions tailored to your choice</li><li><Icon type="lock" size={17}/> Demo only—nothing is submitted</li></ul></div><ApplyFlow initial={initial}/></div></section>}
      {["terms","privacy","contact"].includes(page)&&<section className="legal-page"><div className="wrap"><span>{page==="contact"?"SUPPORT":"LEGAL"}</span><h1>{page==="terms"?"Terms of Use":page==="privacy"?"Privacy Policy":"Contact Us"}</h1>
        {page==="terms"&&<p>This website is an informational demo only. It does not submit applications, provide insurance quotes or make lending decisions. Rates, fees, coverage, eligibility and approval are determined by individual providers; review their official documents before making a decision.</p>}
        {page==="privacy"&&<p>This website currently demonstrates the comparison form only. Form entries are not submitted to lenders, insurers or other providers. Do not enter sensitive financial account numbers or identification numbers.</p>}
        {page==="contact"&&<p>Questions about this comparison demo? Call <a href={`tel:${PHONE}`}>{PHONE}</a>. This website does not issue offers or policies; contact the relevant provider for questions about an existing account.</p>}
      </div></section>}
    </main>
    <Footer go={go}/>
  </>;
}
