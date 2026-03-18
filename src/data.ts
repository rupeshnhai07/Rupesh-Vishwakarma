import { ServiceItem, ToolItem } from './types';

export const DAILY_TOOLS: ToolItem[] = [
  { 
    id: 'calc', 
    title: 'Calculator', 
    description: 'Basic arithmetic calculator', 
    category: 'daily', 
    icon: 'Calculator', 
    path: '/tools/calculator',
    steps: ['Enter numbers using the keypad', 'Select an operator (+, -, *, /)', 'Click "=" to see the result']
  },
  { 
    id: 'age-calc', 
    title: 'Age Calculator', 
    description: 'Calculate exact age from DOB', 
    category: 'daily', 
    icon: 'User', 
    path: '/tools/age-calculator',
    requirements: ['Date of Birth'],
    steps: ['Select your date of birth', 'Click "Calculate"', 'View your age in years, months, and days']
  },
  { 
    id: 'emi-calc', 
    title: 'EMI Calculator', 
    description: 'Calculate loan EMIs', 
    category: 'daily', 
    icon: 'CreditCard', 
    path: '/tools/emi-calculator',
    requirements: ['Loan Amount', 'Interest Rate', 'Loan Tenure'],
    steps: ['Enter the loan amount', 'Enter the annual interest rate', 'Enter the tenure in months/years', 'View your monthly EMI']
  },
  { 
    id: 'gst-calc', 
    title: 'GST Calculator', 
    description: 'Calculate GST amounts', 
    category: 'daily', 
    icon: 'Percent', 
    path: '/tools/gst-calculator',
    requirements: ['Net Amount', 'GST Rate (%)'],
    steps: ['Enter the initial amount', 'Select or enter the GST percentage', 'View the GST amount and total price']
  },
  { id: 'currency', title: 'Currency Converter', description: 'Real-time currency rates', category: 'daily', icon: 'RefreshCw', path: '/tools/currency-converter' },
  { id: 'password', title: 'Password Generator', description: 'Secure password creator', category: 'daily', icon: 'Lock', path: '/tools/password-generator' },
  { id: 'qr-gen', title: 'QR Code Generator', description: 'Create QR codes for text/URLs', category: 'daily', icon: 'QrCode', path: '/tools/qr-generator' },
  { id: 'todo', title: 'To-Do List', description: 'Manage your daily tasks', category: 'daily', icon: 'CheckSquare', path: '/tools/todo-list' },
  { id: 'notes', title: 'Quick Notes', description: 'Save notes locally', category: 'daily', icon: 'FileText', path: '/tools/quick-notes' },
  { id: 'word-count', title: 'Word Counter', description: 'Count words and characters', category: 'daily', icon: 'Type', path: '/tools/word-counter' },
];

export const DOCUMENT_TOOLS: ToolItem[] = [
  { 
    id: 'img-pdf', 
    title: 'Image to PDF', 
    description: 'Convert images to PDF', 
    category: 'document', 
    icon: 'FileImage', 
    path: '/tools/image-to-pdf',
    requirements: ['One or more image files (JPG, PNG)', 'Stable internet connection'],
    steps: ['Upload your images', 'Reorder them if needed', 'Click "Generate PDF"', 'Download your file']
  },
  { id: 'pdf-word', title: 'PDF to Word', description: 'Convert PDF to Word text', category: 'document', icon: 'FileText', path: '/tools/pdf-word', steps: ['Upload your PDF file', 'Wait for processing', 'Download the converted Word document'] },
  { id: 'img-compress', title: 'Image Compressor', description: 'Reduce image file size', category: 'document', icon: 'Minimize2', path: '/tools/image-compressor', steps: ['Upload your image', 'Adjust compression quality', 'Download the compressed image'] },
  { id: 'img-resize', title: 'Image Resizer', description: 'Change image dimensions', category: 'document', icon: 'Maximize2', path: '/tools/image-resizer', steps: ['Upload your image', 'Enter new width or height', 'Download the resized image'] },
  { id: 'bg-remove', title: 'Background Remover', description: 'Remove image background', category: 'document', icon: 'Eraser', path: '/tools/bg-remove', steps: ['Upload your image', 'Wait for AI processing', 'Download the image with transparent background'] },
  { 
    id: 'resume', 
    title: 'Resume Builder', 
    description: 'Create professional resumes', 
    category: 'document', 
    icon: 'Briefcase', 
    path: '/tools/resume-builder',
    requirements: ['Personal details', 'Work experience history', 'Education details', 'Professional summary'],
    steps: ['Enter your personal info', 'Add your work experience', 'List your education', 'Preview and download as PDF']
  },
  { id: 'passport-photo', title: 'Passport Photo Maker', description: 'Create passport size photos', category: 'document', icon: 'UserCircle', path: '/tools/passport-photo', steps: ['Upload your photo', 'Crop to passport size', 'Download the formatted photo'] },
  { id: 'digital-sign', title: 'Digital Signature', description: 'Generate digital signatures', category: 'document', icon: 'PenTool', path: '/tools/digital-signature', steps: ['Draw your signature', 'Adjust color and thickness', 'Download as PNG'] },
];

export const GOVT_SERVICES: ServiceItem[] = [
  {
    id: 'aadhaar',
    title: 'Aadhaar Card',
    description: 'Unique Identification Authority of India (UIDAI)',
    category: 'Identity',
    icon: 'Fingerprint',
    link: 'https://uidai.gov.in/',
    requirements: ['Proof of Identity', 'Proof of Address', 'Date of Birth Proof'],
    steps: ['Visit Enrollment Center', 'Submit Documents', 'Biometric Capture', 'Receive Aadhaar by Post']
  },
  {
    id: 'pan',
    title: 'PAN Card',
    description: 'Permanent Account Number for Tax Purposes',
    category: 'Identity',
    icon: 'CreditCard',
    link: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
    requirements: ['Proof of Identity', 'Proof of Address', 'Date of Birth Proof', 'Photographs'],
    steps: ['Fill Form 49A', 'Pay Fee', 'Submit Documents', 'Receive PAN Card']
  },
  {
    id: 'voter-id',
    title: 'Voter ID',
    description: 'Election Commission of India (ECI)',
    category: 'Identity',
    icon: 'UserCheck',
    link: 'https://voters.eci.gov.in/',
    requirements: ['Proof of Age', 'Proof of Residence', 'Photograph'],
    steps: ['Register on NVSP Portal', 'Fill Form 6', 'Verification by BLO', 'Receive EPIC Card']
  },
  {
    id: 'driving-license',
    title: 'Driving Licence',
    description: 'Ministry of Road Transport & Highways',
    category: 'Transport',
    icon: 'Truck',
    link: 'https://sarathi.parivahan.gov.in/',
    requirements: ['Learner License', 'Age Proof', 'Address Proof', 'Medical Certificate'],
    steps: ['Apply for Learner License', 'Wait for 30 Days', 'Book Driving Test Slot', 'Pass Test and Get License']
  },
  {
    id: 'passport',
    title: 'Passport',
    description: 'Ministry of External Affairs',
    category: 'Identity',
    icon: 'Globe',
    link: 'https://www.passportindia.gov.in/',
    requirements: ['Address Proof', 'Date of Birth Proof', 'Non-ECR Documents'],
    steps: ['Register on Passport Seva', 'Fill Application', 'Pay and Schedule Appointment', 'Visit PSK', 'Police Verification']
  },
  {
    id: 'ration-card',
    title: 'Ration Card',
    description: 'Department of Food, Supplies and Consumer Affairs',
    category: 'Food',
    icon: 'ShoppingBag',
    link: 'https://nfs.delhi.gov.in/',
    requirements: ['Proof of Residence', 'Aadhaar Card of all family members', 'Income Proof', 'Photographs'],
    steps: ['Apply online or at Circle Office', 'Submit family details', 'Field verification by Inspector', 'Receive Ration Card']
  },
];

export const CERTIFICATES: ServiceItem[] = [
  { 
    id: 'birth-cert', 
    title: 'Birth Certificate', 
    description: 'Official record of birth issued by the Municipal Corporation or Gram Panchayat.', 
    category: 'Life Events', 
    icon: 'Baby',
    link: 'https://crsorgi.gov.in/',
    requirements: ['Hospital Discharge Summary', 'ID Proof of Parents', 'Address Proof', 'Application Form', 'Affidavit (if delayed)'],
    steps: ['Register birth within 21 days', 'Apply at local Municipal office or online portal', 'Verification by Registrar', 'Download/Collect Certificate']
  },
  { 
    id: 'death-cert', 
    title: 'Death Certificate', 
    description: 'Official record of death issued by the Registrar of Births and Deaths.', 
    category: 'Life Events', 
    icon: 'Skull',
    link: 'https://crsorgi.gov.in/',
    requirements: ['Medical Certificate of Cause of Death', 'ID Proof of Deceased', 'ID Proof of Applicant', 'Address Proof', 'Application Form'],
    steps: ['Register death within 21 days', 'Submit application to local authority', 'Verification of records', 'Issuance of certificate']
  },
  { 
    id: 'income-cert', 
    title: 'Income Certificate', 
    description: 'Proof of annual income issued by the Revenue Department/Tehsildar.', 
    category: 'Finance', 
    icon: 'IndianRupee',
    link: 'https://edistrict.delhigovt.nic.in/', // Example link, varies by state
    requirements: ['Salary Slip/ITR', 'Address Proof', 'ID Proof', 'Application Form', 'Affidavit of Income'],
    steps: ['Apply on State e-District portal', 'Upload documents', 'Verification by Patwari/Tehsildar', 'Download certificate']
  },
  { 
    id: 'caste-cert', 
    title: 'Caste Certificate', 
    description: 'Proof of belonging to a particular caste (SC/ST/OBC).', 
    category: 'Social', 
    icon: 'Users',
    link: 'https://edistrict.delhigovt.nic.in/', // Example link
    requirements: ['Caste Proof of Father/Relative', 'ID Proof', 'Address Proof', 'Application Form', 'Affidavit'],
    steps: ['Apply online or at SDM office', 'Submit community proof', 'Field verification', 'Issuance of certificate']
  },
  { 
    id: 'domicile-cert', 
    title: 'Domicile Certificate', 
    description: 'Proof of residence in a particular state for a specified period.', 
    category: 'Residence', 
    icon: 'Home',
    link: 'https://edistrict.delhigovt.nic.in/', // Example link
    requirements: ['Proof of residence for 15+ years', 'ID Proof', 'Education Certificates', 'Voter ID/Ration Card', 'Application Form'],
    steps: ['Apply on State portal', 'Submit residence proof', 'Verification by local authorities', 'Download certificate']
  },
  { 
    id: 'marriage-cert', 
    title: 'Marriage Certificate', 
    description: 'Legal proof of marriage issued by the Registrar of Marriages.', 
    category: 'Life Events', 
    icon: 'Heart',
    link: 'https://edistrict.delhigovt.nic.in/',
    requirements: ['Marriage Invitation Card', 'Photographs of Marriage', 'ID Proof of both parties', 'Witnesses with ID Proof', 'Age Proof'],
    steps: ['Apply online or at SDM office', 'Schedule appointment', 'Visit with witnesses', 'Receive certificate']
  },
];

export const SCHEMES: ServiceItem[] = [
  {
    id: 'pmay',
    title: 'Pradhan Mantri Awas Yojana',
    description: 'Housing for All (Urban & Rural) providing subsidy on home loans.',
    category: 'Housing',
    icon: 'Home',
    link: 'https://pmaymis.gov.in/',
    benefits: ['Subsidy up to ₹2.67 Lakh', 'Preference to Women & Senior Citizens', 'Eco-friendly construction'],
    eligibility: 'EWS (Income < ₹3L), LIG (Income ₹3L-6L), MIG (Income ₹6L-18L)',
    requirements: ['Aadhaar Card', 'Income Proof', 'Bank Account Details', 'Affidavit of no pucca house'],
    steps: ['Check eligibility', 'Apply online at PMAY portal', 'Verification by local body', 'Approval and disbursement']
  },
  {
    id: 'pm-kisan',
    title: 'PM-KISAN',
    description: 'Direct income support of ₹6,000 per year to small and marginal farmers.',
    category: 'Farmer',
    icon: 'Sprout',
    link: 'https://pmkisan.gov.in/',
    benefits: ['₹6,000 per year in 3 equal installments', 'Direct Benefit Transfer (DBT)'],
    eligibility: 'Landholding farmer families with cultivable land',
    requirements: ['Aadhaar Card', 'Land Records (Khasra/Khatauni)', 'Bank Account', 'Mobile Number'],
    steps: ['Register on PM-KISAN portal', 'Self-registration or via CSC', 'Verification by State/UT', 'Payment credit to bank']
  },
  {
    id: 'ayushman-bharat',
    title: 'Ayushman Bharat (PM-JAY)',
    description: 'Worlds largest health insurance scheme providing ₹5 Lakh cover per family.',
    category: 'Health',
    icon: 'HeartPulse',
    link: 'https://setu.pmjay.gov.in/setu/',
    benefits: ['Cashless treatment at empanelled hospitals', '₹5 Lakh cover per family per year', 'Pre-existing diseases covered'],
    eligibility: 'Families listed in SECC 2011 data and specific occupational categories',
    requirements: ['Aadhaar Card/Ration Card', 'Mobile Number', 'PM-JAY ID/Letter'],
    steps: ['Check eligibility on portal', 'Visit empanelled hospital or CSC', 'E-KYC and Golden Card issuance', 'Avail cashless treatment']
  },
  {
    id: 'sukanya-samriddhi',
    title: 'Sukanya Samriddhi Yojana',
    description: 'Small deposit scheme for the girl child as part of "Beti Bachao Beti Padhao".',
    category: 'Education/Finance',
    icon: 'GraduationCap',
    link: 'https://www.indiapost.gov.in/',
    benefits: ['High interest rate (8.2% approx)', 'Tax benefits under Sec 80C', 'Maturity after 21 years'],
    eligibility: 'Girl child below 10 years of age',
    requirements: ['Birth Certificate of Girl Child', 'ID & Address Proof of Guardian', 'Photograph'],
    steps: ['Visit Post Office or Bank', 'Fill Account Opening Form', 'Deposit initial amount', 'Receive Passbook']
  },
];

export const FORMS = [
  { id: 'f1', title: 'Aadhaar Enrollment Form', category: 'Identity', description: 'Form for Aadhaar enrollment and update.', icon: 'FileText', link: 'https://uidai.gov.in/images/resource/enrolment_update_form_v3.pdf' },
  { id: 'f2', title: 'PAN Card Form 49A', category: 'Identity', description: 'Application for Permanent Account Number.', icon: 'FileText', link: 'https://www.tin-nsdl.com/downloads/pan/download/Form49A_NSDL_e-Gov_20.06.2016.pdf' },
  { id: 'f3', title: 'Voter Registration Form 6', category: 'Identity', description: 'Form for registration of new voter.', icon: 'FileText', link: 'https://voters.eci.gov.in/download-forms' },
  { id: 'f4', title: 'Passport Application Form', category: 'Identity', description: 'Application for fresh or reissue of passport.', icon: 'FileText', link: 'https://www.passportindia.gov.in/AppOnlineProject/online/printForm' },
  { id: 'f5', title: 'Driving Licence Form 2', category: 'Transport', description: 'Form for grant of learner licence.', icon: 'FileText', link: 'https://parivahan.gov.in/parivahan//en/content/all-forms' },
  { id: 'f6', title: 'Birth Certificate Form', category: 'Life Events', description: 'Registration of birth form.', icon: 'FileText', link: 'https://crsorgi.gov.in/web/index.php/auth/login' },
  { id: 'f7', title: 'Income Certificate Form', category: 'Finance', description: 'Application for income certificate.', icon: 'FileText', link: 'https://edistrict.delhigovt.nic.in/' },
  { id: 'f8', title: 'Caste Certificate Form', category: 'Social', description: 'Application for caste certificate.', icon: 'FileText', link: 'https://edistrict.delhigovt.nic.in/' },
  { id: 'f9', title: 'Ration Card Form', category: 'Food', description: 'Application for new ration card.', icon: 'FileText', link: 'https://nfs.delhi.gov.in/' },
  { id: 'f10', title: 'Scholarship Application Form', category: 'Education', description: 'Application for various scholarships.', icon: 'FileText', link: 'https://scholarships.gov.in/' },
];
