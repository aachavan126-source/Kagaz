export interface SpecItem {
  label: string;
  widthPx: number;
  heightPx: number;
  cmSize: string;
  minKB: number;
  maxKB: number;
  format: 'JPG' | 'PDF';
  nameDateDefault?: boolean;
  notes: string;
}

export interface ExamFAQ {
  q: string;
  a: string;
}

export interface ExamPreset {
  slug: string;
  name: string;
  shortName: string;
  category: 'National' | 'Banking' | 'Railways' | 'Entrance' | 'State PSC' | 'Teaching' | 'Govt ID';
  conductingBody: string;
  summary: string;
  popular: boolean;
  photo: SpecItem;
  signature: SpecItem;
  extra?: SpecItem[];
  pdfNote: string;
  ageDefaults: {
    minAge: number;
    maxAge: number;
    cutoffNote: string;
  };
  mistakes: string[];
  dos: string[];
  donts: string[];
  faqs: ExamFAQ[];
}

export const EXAMS: ExamPreset[] = [
  {
    slug: 'ssc-cgl-chsl',
    name: 'SSC CGL / CHSL Photo & Signature',
    shortName: 'SSC CGL/CHSL',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC)',
    summary:
      'Resize your passport photo and signature to exact SSC CGL, CHSL, MTS, and GD dimensions and strict KB limits — ready for upload without rejection.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      nameDateDefault: false,
      notes: 'Clear light background, front-facing, both ears visible, no cap or dark glasses. Keep a clean version if the portal uses live webcam capture.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Sign on plain white unruled paper with black or dark blue ink. Avoid ALL CAPS signatures and keep it crisp and legible.',
    },
    pdfNote: 'Supporting certificates (when requested during scrutiny/DV) are typically uploaded as clear PDFs under 100 KB–200 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 30,
      cutoffNote: 'General limit varies by post (18–27, 20–30, or up to 32 years). Standard relaxation applies for OBC/SC/ST/PwD.',
    },
    mistakes: [
      'Uploading a blurred or dark-background selfie instead of a proper passport photo.',
      'Wearing spectacles with glare or sunglasses in the photograph.',
      'Signature written in CAPITAL LETTERS (SSC explicitly rejects block-letter signatures).',
      'Image file smaller than 20 KB or larger than 50 KB causing instant portal upload failure.',
    ],
    dos: [
      'Use a plain white or light-coloured background with even lighting.',
      'Keep your face centered, looking directly into the camera.',
      'Crop tightly around the signature with clean white margins.',
      'Save and upload strictly as a .jpg / .jpeg file.',
    ],
    donts: [
      'Do not use heavy mobile beauty filters or tilted angles.',
      'Do not upload a PNG or WebP screenshot renamed to .jpg.',
      'Do not sign on ruled notebook paper or with a faint gel pen.',
    ],
    faqs: [
      {
        q: 'What is the exact photo size for SSC CGL and CHSL?',
        a: 'SSC typically requires a JPEG photograph of 3.5 cm × 4.5 cm (around 276 × 354 px at 200 DPI) strictly between 20 KB and 50 KB.',
      },
      {
        q: 'What is the SSC signature file size limit?',
        a: 'The signature must be in JPEG format, roughly 4.0 cm × 2.0 cm, and strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Is Name and Date required on the SSC photo?',
        a: 'Recent SSC notifications have moved to live photo capture on the portal and no longer require printing the date on uploaded photos, though you can still toggle the Name & Date strip if a specific post asks for it.',
      },
      {
        q: 'Are my photos uploaded to KagazReady servers?',
        a: 'No. Your photos and signatures are never stored on our servers and stay completely private.',
      },
    ],
  },
  {
    slug: 'upsc-cse',
    name: 'UPSC CSE Photo & Signature',
    shortName: 'UPSC CSE',
    category: 'National',
    conductingBody: 'Union Public Service Commission (UPSC)',
    summary:
      'Format your UPSC Civil Services, NDA, and CDS photograph (with optional Name & Date strip) and signature within exact 20 KB–300 KB and pixel bounds.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 450,
      heightPx: 550,
      cmSize: 'Square/Portrait (350–1000 px)',
      minKB: 20,
      maxKB: 300,
      format: 'JPG',
      nameDateDefault: true,
      notes: 'UPSC requires the face to occupy about 3/4th of the photo area, and recent cycles mandate printing your Name and Date of Photo (DOP) at the bottom.',
    },
    signature: {
      label: 'Signature',
      widthPx: 550,
      heightPx: 250,
      cmSize: '350–1000 px width',
      minKB: 20,
      maxKB: 300,
      format: 'JPG',
      notes: 'Clean black ink signature on white unruled paper, clear enough to be read easily on the admit card.',
    },
    pdfNote: 'Photo ID proof (Aadhaar, PAN, Voter ID, Passport, or DL) is required as a single PDF between 20 KB and 300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 32,
      cutoffNote: 'General category candidates must be 21–32 years as of 1 August of the exam year (relaxations for OBC/SC/ST/PwBD).',
    },
    mistakes: [
      'Forgetting to add the candidate Name and Date of Photo (taken within the last 10 days of application start).',
      'Photo dimensions falling below 350 px or exceeding 1000 px.',
      'Uploading a photo where the face is too small or zoomed too far out.',
      'Submitting a blurry ID proof PDF exceeding 300 KB.',
    ],
    dos: [
      'Add a clean white bottom strip showing your full Name and Date of Photo.',
      'Use a recent colour photograph with a plain white background.',
      'Ensure your signature is crisp, dark, and properly cropped.',
      'Compress your ID proof PDF below 300 KB while keeping text readable.',
    ],
    donts: [
      'Do not cover your face or chin with the Name & Date text strip.',
      'Do not use an outdated photograph older than allowed by the notification.',
      'Do not submit password-protected PDFs for ID proof.',
    ],
    faqs: [
      {
        q: 'What is the UPSC photo pixel and KB requirement?',
        a: 'UPSC accepts JPG images between 20 KB and 300 KB with width and height typically between 350 px and 1000 px (3:4 or 1:1 portrait framing works cleanly).',
      },
      {
        q: 'How do I add Name and Date on my UPSC photo?',
        a: 'Use the built-in Name & Date toggle in the tool above. It adds a crisp white bar below the image without hiding any part of your face.',
      },
      {
        q: 'What size should the UPSC ID proof PDF be?',
        a: 'The government photo ID PDF must be between 20 KB and 300 KB, unencrypted, and clearly readable.',
      },
    ],
  },
  {
    slug: 'ibps-po-clerk',
    name: 'IBPS PO / Clerk Photo, Signature & Thumb',
    shortName: 'IBPS PO/Clerk',
    category: 'Banking',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    summary:
      'Complete IBPS PO, Clerk, RRB, and SBI upload kit: Passport Photo, Signature, Left Thumb Impression, and Handwritten Declaration sized in seconds.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 200,
      heightPx: 230,
      cmSize: '4.5 cm × 3.5 cm (200×230 px)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Recent passport-style colour photo against a light/white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 140,
      heightPx: 60,
      cmSize: '140 × 60 px',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Sign on white paper with black ink pen. Signature in CAPITAL LETTERS is not accepted.',
    },
    extra: [
      {
        label: 'Left Thumb Impression',
        widthPx: 240,
        heightPx: 240,
        cmSize: '240 × 240 px (3×3 cm)',
        minKB: 20,
        maxKB: 50,
        format: 'JPG',
        notes: 'Use black or blue ink pad on plain white paper. Avoid smudging so ridges remain visible.',
      },
      {
        label: 'Handwritten Declaration',
        widthPx: 800,
        heightPx: 400,
        cmSize: '800 × 400 px (10×5 cm)',
        minKB: 50,
        maxKB: 100,
        format: 'JPG',
        notes: 'Write in English with black ink on white paper in your own handwriting (not capital letters).',
      },
    ],
    pdfNote: 'Educational/category certificates are generally checked at document verification or uploaded as PDF under 500 KB.',
    ageDefaults: {
      minAge: 20,
      maxAge: 30,
      cutoffNote: 'IBPS PO is typically 20–30 years; IBPS Clerk is 20–28 years (relaxation applies for reserved categories).',
    },
    mistakes: [
      'Mixing up the Left Thumb Impression and Signature files during upload.',
      'Writing the Handwritten Declaration in ALL CAPS (leads to rejection).',
      'Signature image larger than 20 KB or blurry because it was photographed from too far away.',
      'Forgetting that IBPS requires exact 800 × 400 px for the handwritten declaration.',
    ],
    dos: [
      'Use clean black ink for both signature and handwritten declaration.',
      'Verify each file individually: Photo (20–50 KB), Sign (10–20 KB), Thumb (20–50 KB), Declaration (50–100 KB).',
      'Use the signature contrast booster to make paper backgrounds pure white.',
    ],
    donts: [
      'Do not use someone else’s handwriting for the declaration.',
      'Do not upload a smudged or faint thumb impression.',
    ],
    faqs: [
      {
        q: 'What is the IBPS handwritten declaration size?',
        a: 'IBPS specifies 800 × 400 pixels (about 10 cm × 5 cm at 200 DPI) in JPG format between 50 KB and 100 KB.',
      },
      {
        q: 'What is the IBPS left thumb impression size?',
        a: 'The left thumb impression should be 240 × 240 pixels in JPG format between 20 KB and 50 KB.',
      },
      {
        q: 'Can I sign in capital letters for IBPS?',
        a: 'No. IBPS strictly forbids signatures and declarations written in capital (block) letters.',
      },
    ],
  },
  {
    slug: 'rrb-ntpc',
    name: 'RRB NTPC / Group D Photo & Signature',
    shortName: 'RRB NTPC',
    category: 'Railways',
    conductingBody: 'Railway Recruitment Boards (RRB)',
    summary:
      'Resize your photograph and signature to exact Railway Recruitment Board (RRB NTPC, ALP, Group D, JE) pixel and KB limits.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 320,
      heightPx: 410,
      cmSize: '3.5 cm × 4.5 cm (320×410 px)',
      minKB: 30,
      maxKB: 70,
      format: 'JPG',
      notes: 'Plain white background only. Face must be clearly visible without sunglasses, cap, or shadow across the face.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 140,
      cmSize: '50 mm × 20 mm',
      minKB: 30,
      maxKB: 70,
      format: 'JPG',
      notes: 'Running handwriting signature (not block letters) with black or blue ink on plain white paper.',
    },
    pdfNote: 'SC/ST/OBC/EWS certificates (when claiming fee concession or travel pass) are uploaded as PDF under 300 KB–500 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 33,
      cutoffNote: 'Undergraduate posts usually 18–30/33 years; Graduate posts 18–33/36 years depending on the notification.',
    },
    mistakes: [
      'Uploading a photo under 30 KB (RRB often rejects files below 30 KB, unlike SSC).',
      'Using a blue or grey studio backdrop instead of plain white.',
      'Signing inside a very small box so the cropped image turns pixelated.',
    ],
    dos: [
      'Keep both photo and signature between 30 KB and 70 KB.',
      'Use a bright, shadow-free white background for the photo.',
      'Keep the exact filename simple without spaces or special characters.',
    ],
    donts: [
      'Do not wear tinted glasses or caps.',
      'Do not compress your signature below 30 KB if the portal enforces a 30 KB minimum.',
    ],
    faqs: [
      {
        q: 'Why does my RRB photo get rejected even when it is under 50 KB?',
        a: 'Many RRB portals enforce a minimum size of 30 KB for both photos and signatures. Files below 30 KB fail validation.',
      },
      {
        q: 'What background colour is allowed for RRB NTPC photos?',
        a: 'A plain white background is strictly recommended by Railway Recruitment Boards.',
      },
      {
        q: 'What is the RRB signature dimension and KB range?',
        a: 'RRB NTPC, ALP, and Group D generally require a running-handwriting signature of 50 mm × 20 mm (around 300 × 140 px) in JPG format between 30 KB and 70 KB.',
      },
    ],
  },
  {
    slug: 'neet-ug',
    name: 'NEET UG Photo, Postcard & Signature',
    shortName: 'NEET UG',
    category: 'Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    summary:
      'Format your NEET UG passport photo, postcard-size photo (4×6 inch), signature, and finger impressions to exact NTA guidelines.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 413,
      heightPx: 531,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 200,
      format: 'JPG',
      nameDateDefault: true,
      notes: '80% face coverage (ears visible) against a white background. Toggle Name & Date strip at the bottom as required by NTA.',
    },
    signature: {
      label: 'Signature',
      widthPx: 350,
      heightPx: 150,
      cmSize: 'Horizontal signature',
      minKB: 4,
      maxKB: 30,
      format: 'JPG',
      notes: 'Black ink on plain white paper, running handwriting.',
    },
    extra: [
      {
        label: 'Postcard Photo (4×6 inch)',
        widthPx: 600,
        heightPx: 900,
        cmSize: '4" × 6" (10 cm × 15 cm)',
        minKB: 10,
        maxKB: 200,
        format: 'JPG',
        nameDateDefault: true,
        notes: 'Same recent white-background photo scaled to 4:6 portrait aspect ratio with Name & Date printed below.',
      },
      {
        label: 'Left & Right Fingers/Thumb',
        widthPx: 400,
        heightPx: 300,
        cmSize: 'Landscape impression',
        minKB: 10,
        maxKB: 200,
        format: 'JPG',
        notes: 'Clean blue/black ink impressions of left and right hand fingers and thumbs on white paper.',
      },
    ],
    pdfNote: 'Category, PwBD, and Class 10 certificates are usually uploaded as PDF between 50 KB and 300 KB.',
    ageDefaults: {
      minAge: 17,
      maxAge: 99,
      cutoffNote: 'Minimum age is 17 years as of 31 December of the admission year. Currently there is no upper age limit.',
    },
    mistakes: [
      'Uploading the same 3.5×4.5 ratio image into the 4×6 Postcard Photo slot.',
      'Forgetting Name and Date of Photo on both passport and postcard images.',
      'Signature exceeding the strict 30 KB limit.',
    ],
    dos: [
      'Use the exact same photo session for both Passport and Postcard photos.',
      'Ensure both ears are visible and lighting is even on a white wall.',
      'Keep Class 10 / Category PDFs clearly legible under 300 KB.',
    ],
    donts: [
      'Do not wear a mask, cap, or reflective goggles.',
      'Do not submit a Polaroid or low-light phone snapshot.',
    ],
    faqs: [
      {
        q: 'What is the difference between NEET passport and postcard photo?',
        a: 'Both use the same image (10–200 KB, JPG), but the passport photo is 3.5×4.5 cm while the postcard photo is 4×6 inches (2:3 ratio).',
      },
      {
        q: 'What is the NEET UG signature size limit?',
        a: 'The signature must be in JPG format strictly between 4 KB and 30 KB.',
      },
      {
        q: 'What size should NEET UG finger and thumb impressions be?',
        a: 'Left and right hand fingers & thumb impressions should be clean blue/black ink scans in JPG format between 10 KB and 200 KB on plain white paper.',
      },
    ],
  },
  {
    slug: 'jee-main',
    name: 'JEE Main Photo & Signature',
    shortName: 'JEE Main',
    category: 'Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    summary:
      'Resize your JEE Main passport photo (10–200 KB) and signature (4–30 KB) cleanly for NTA online registration.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 413,
      heightPx: 531,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 200,
      format: 'JPG',
      notes: 'Colour or B&W with 80% face coverage (without mask), ears visible, against a plain white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 350,
      heightPx: 150,
      cmSize: 'Horizontal signature',
      minKB: 4,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear signature on white paper with black/blue ink, between 4 KB and 30 KB.',
    },
    pdfNote: 'Category/PwD certificates (if applicable) must be uploaded as PDFs between 50 KB and 300 KB.',
    ageDefaults: {
      minAge: 15,
      maxAge: 99,
      cutoffNote: 'There is no age limit for appearing in JEE Main, provided you meet Class 12 passing-year rules.',
    },
    mistakes: [
      'Uploading a photo with heavy background shadows.',
      'Signature exceeding 30 KB or having dark grey paper background.',
      'Uploading PNG files instead of JPG/JPEG.',
    ],
    dos: [
      'Crop neatly so your face fills about 80% of the frame.',
      'Keep your signature well-lit and clean using our contrast filter.',
    ],
    donts: [
      'Do not use old school-uniform photos taken years ago.',
      'Do not edit or filter your facial features.',
    ],
    faqs: [
      {
        q: 'What is the JEE Main photo size in KB?',
        a: 'NTA requires the JEE Main photograph to be in JPG/JPEG format between 10 KB and 200 KB.',
      },
      {
        q: 'What is the JEE Main signature size limit?',
        a: 'Your signature must be between 4 KB and 30 KB in JPG/JPEG format.',
      },
      {
        q: 'What PDF size does NTA allow for JEE Main category certificates?',
        a: 'Category, EWS, and PwD certificates must be uploaded as clear, unencrypted PDFs between 50 KB and 300 KB.',
      },
    ],
  },
  {
    slug: 'bpsc',
    name: 'BPSC Photo & Signature Resizer (CCE / TRE)',
    shortName: 'BPSC',
    category: 'State PSC',
    conductingBody: 'Bihar Public Service Commission (BPSC)',
    summary:
      'BPSC photo and signature resizer for CCE, TRE & Bihar govt forms. Resize English & Hindi signatures to 220×100 px (5–15 KB) and photos (10–25 KB) cleanly.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 250,
      heightPx: 250,
      cmSize: '250 × 250 px',
      minKB: 10,
      maxKB: 25,
      format: 'JPG',
      notes: 'Clean bright background, front-facing. Note: BPSC often uses live webcam capture plus an uploaded signature image.',
    },
    signature: {
      label: 'Signature (English / Hindi)',
      widthPx: 220,
      heightPx: 100,
      cmSize: '220 × 100 px',
      minKB: 5,
      maxKB: 15,
      format: 'JPG',
      notes: 'BPSC requires BOTH English and Hindi signatures, each strictly under 15 KB and 220 × 100 px.',
    },
    pdfNote: 'Matriculation, Graduation, Caste, and Domicile certificates are uploaded individually as PDFs under 100 KB.',
    ageDefaults: {
      minAge: 20,
      maxAge: 37,
      cutoffNote: 'General male upper age limit is typically 37 years (40 years for female/BC/EBC, 42 for SC/ST).',
    },
    mistakes: [
      'Uploading a signature larger than 15 KB — BPSC strictly rejects > 15 KB files.',
      'Forgetting that Hindi and English signatures are separate upload boxes.',
      'Uploading blurry marksheet PDFs over the strict 100 KB ceiling.',
    ],
    dos: [
      'Resize both English and Hindi signatures to 220 × 100 px and strictly under 15 KB.',
      'Use our Auto-Trim and white-background cleaner so thin Hindi/Devanagari strokes stay dark.',
      'Use our 100 KB PDF Compressor to keep certificates crisp and readable.',
    ],
    donts: [
      'Do not leave wide empty white space around the signature — it makes the text tiny at 220×100 px.',
      'Do not upload PNG screenshots or password-protected PDF certificates.',
    ],
    faqs: [
      {
        q: 'What is the BPSC signature size limit?',
        a: 'BPSC typically requires 220 × 100 pixels in JPG format strictly below 15 KB for both English and Hindi signatures.',
      },
      {
        q: 'What is the PDF certificate size limit for BPSC?',
        a: 'Most uploaded certificates (Matric, Graduation, Caste, NCL, Domicile) must be in PDF format strictly under 100 KB.',
      },
      {
        q: 'How do I keep my Hindi signature clear under 15 KB for BPSC?',
        a: 'Sign with a dark black ballpoint pen on plain white paper, enable Auto-Trim Empty White Paper and Clean White Background, and set Max KB to 15.',
      },
    ],
  },
  {
    slug: 'uppsc',
    name: 'UPPSC Photo Resizer & Signature Format (PCS / RO-ARO)',
    shortName: 'UPPSC',
    category: 'State PSC',
    conductingBody: 'Uttar Pradesh Public Service Commission (UPPSC)',
    summary:
      'UPPSC photo resizer and signature format tool for OTR, PCS & RO/ARO. Resize to 3.5×4.5 cm (20–50 KB) and signature (3.5×1.5 cm, 10–30 KB) cleanly.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear colour passport photo with light background and full face visible.',
    },
    signature: {
      label: 'Signature',
      widthPx: 276,
      heightPx: 118,
      cmSize: '3.5 cm × 1.5 cm',
      minKB: 10,
      maxKB: 30,
      format: 'JPG',
      notes: 'UPPSC commonly requires your signature (and sometimes your name written cleanly below it inside the same image depending on the cycle).',
    },
    pdfNote: 'Certificates uploaded during mains/OTR are typically clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 40,
      cutoffNote: 'General limit is typically 21–40 years as of 1 July of the recruitment year (relaxations apply for UP reserved categories).',
    },
    mistakes: [
      'Uploading a photo and signature combined improperly when the portal expects separate files (or vice versa).',
      'Photo older than 6 months or wearing glasses with flash reflection.',
      'File size exceeding 50 KB during OTR submission.',
    ],
    dos: [
      'Double-check your UPPSC OTR profile preview carefully before locking.',
      'Ensure the signature is crisp and dark against plain unruled white paper.',
      'Export strictly as JPG/JPEG at 200 DPI (3.5×4.5 cm photo, 3.5×1.5 cm signature).',
    ],
    donts: [
      'Do not use low-resolution WhatsApp-forwarded photos.',
      'Do not leave wide blank margins around your signature.',
    ],
    faqs: [
      {
        q: 'What is the UPPSC OTR photo size?',
        a: 'UPPSC requires a 3.5 cm × 4.5 cm (about 276 × 354 px at 200 DPI) JPEG photograph, usually between 20 KB and 50 KB.',
      },
      {
        q: 'What is the UPPSC signature dimension and format?',
        a: 'The standard ratio is 3.5 cm × 1.5 cm in JPEG format between 10 KB and 30 KB, signed cleanly on plain white paper.',
      },
      {
        q: 'What PDF size limit does UPPSC use for certificates?',
        a: 'During Mains or OTR verification, UPPSC generally expects unencrypted PDFs under 200 KB–300 KB.',
      },
    ],
  },
  {
    slug: 'mpsc',
    name: 'MPSC Rajyaseva Photo & Signature',
    shortName: 'MPSC',
    category: 'State PSC',
    conductingBody: 'Maharashtra Public Service Commission (MPSC)',
    summary:
      'Resize your MPSC Rajyaseva, Combine Group B/C, and technical exam photo and signature cleanly under 50 KB.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Recent passport photograph with plain white background and clear face.',
    },
    signature: {
      label: 'Signature',
      widthPx: 276,
      heightPx: 118,
      cmSize: '3.5 cm × 1.5 cm',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Sign on white unruled paper using black ink pen.',
    },
    pdfNote: 'Domicile, Non-Creamy Layer, Caste, and Educational PDFs should generally be clear and under 500 KB.',
    ageDefaults: {
      minAge: 19,
      maxAge: 38,
      cutoffNote: 'Open category upper limit is typically 38 years (43 years for reserved categories in Maharashtra).',
    },
    mistakes: [
      'Uploading scanned PDFs larger than 500 KB to the MPSC profile portal.',
      'Cropping the photo too tightly so shoulders/ears are cut off.',
      'Faint pencil or light-blue ink signature that fails legibility check.',
    ],
    dos: [
      'Keep both photo and signature crisp in JPG format between 20–50 KB (photo) and 10–50 KB (sign).',
      'Use clean black ink for your signature.',
    ],
    donts: [
      'Do not upload tilted phone photos of printed documents.',
    ],
    faqs: [
      {
        q: 'What is the MPSC photo and signature size?',
        a: 'MPSC generally accepts a 3.5 × 4.5 cm photo (20–50 KB) and signature (10–50 KB) in JPG format.',
      },
      {
        q: 'Can I compress my Maharashtra domicile PDF here?',
        a: 'Yes! Use the PDF Compressor tool on KagazReady to reduce your document size quickly and privately.',
      },
      {
        q: 'What ink and paper should I use for my MPSC signature?',
        a: 'Sign cleanly with a black ink ballpoint pen on plain unruled white paper, then crop and clean shadows before uploading (10–50 KB JPG).',
      },
    ],
  },
  {
    slug: 'ctet',
    name: 'CTET Photo & Signature Resizer',
    shortName: 'CTET',
    category: 'Teaching',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    summary:
      'Resize your CTET Paper I & Paper II photograph (10–100 KB) and signature (3–30 KB) accurately for CBSE online submission.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 100,
      format: 'JPG',
      notes: 'Recent passport-size colour photo with light/white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 276,
      heightPx: 118,
      cmSize: '3.5 cm × 1.5 cm',
      minKB: 3,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear horizontal signature on white paper, strictly between 3 KB and 30 KB.',
    },
    pdfNote: 'Keep your B.Ed / D.El.Ed and marksheet scans handy for counselling/verification (under 200 KB PDF).',
    ageDefaults: {
      minAge: 18,
      maxAge: 99,
      cutoffNote: 'There is no upper age limit to appear for CTET.',
    },
    mistakes: [
      'Signature file exceeding the strict 30 KB ceiling.',
      'Uploading a selfie with patterned wallpaper in the background.',
      'Using PNG instead of JPG/JPEG format.',
    ],
    dos: [
      'Keep your photo between 10 KB and 100 KB and signature between 3 KB and 30 KB.',
      'Preview both images on the final confirmation page before paying the fee.',
    ],
    donts: [
      'Do not leave large blank borders around your signature.',
    ],
    faqs: [
      {
        q: 'What is the CTET photo size in KB?',
        a: 'CBSE CTET requires a JPG photograph of 3.5 cm × 4.5 cm between 10 KB and 100 KB.',
      },
      {
        q: 'What is the CTET signature size in KB?',
        a: 'The CTET signature must be in JPG format between 3 KB and 30 KB.',
      },
      {
        q: 'Why does CTET reject my signature image during upload?',
        a: 'The usual causes are exceeding 30 KB, uploading a PNG screenshot instead of JPG, or leaving wide blank space around a faint signature.',
      },
    ],
  },
  {
    slug: 'pan-card',
    name: 'PAN Card (NSDL / UTIITSL) Photo & Signature',
    shortName: 'PAN Card',
    category: 'Govt ID',
    conductingBody: 'Protean (NSDL) / UTIITSL',
    summary:
      'Resize your PAN Card photograph and signature to exact NSDL & UTIITSL portal specifications (under 30 KB / 50 KB) for smooth online submission.',
    popular: true,
    photo: {
      label: 'PAN Card Photo (NSDL)',
      widthPx: 213,
      heightPx: 213,
      cmSize: '2.5 cm × 3.5 cm / 213×213 px',
      minKB: 5,
      maxKB: 50,
      format: 'JPG',
      notes: 'NSDL uses 3.5×2.5 cm (under 50 KB); UTIITSL uses 213×213 px square (under 30 KB). Check your portal below and switch tabs if needed.',
    },
    signature: {
      label: 'PAN Signature (NSDL)',
      widthPx: 400,
      heightPx: 200,
      cmSize: '2 cm × 4.5 cm (200 DPI)',
      minKB: 5,
      maxKB: 50,
      format: 'JPG',
      notes: 'Sign on plain white paper with black or dark blue pen. Clean white background recommended.',
    },
    extra: [
      {
        label: 'UTIITSL Photo (Square)',
        widthPx: 213,
        heightPx: 213,
        cmSize: '213 × 213 px (300 DPI)',
        minKB: 5,
        maxKB: 30,
        format: 'JPG',
        notes: 'UTIITSL strictly requires a square 213×213 px JPG image below 30 KB.',
      },
      {
        label: 'UTIITSL Signature',
        widthPx: 400,
        heightPx: 200,
        cmSize: '400 × 200 px (600 DPI)',
        minKB: 5,
        maxKB: 60,
        format: 'JPG',
        notes: 'Clean black/dark blue ink signature on white unruled paper strictly under 60 KB.',
      },
    ],
    pdfNote: 'Supporting proof (Aadhaar, DOB, Address) on NSDL/UTIITSL must be a clear PDF strictly under 300 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 99,
      cutoffNote: 'Minors can apply through a parent/guardian; adults apply directly with no upper age limit.',
    },
    mistakes: [
      'Uploading a photo larger than 30 KB on the UTIITSL portal.',
      'Leaving grey shadows around the signature so it fails verification.',
      'Uploading PNG/HEIC instead of standard JPG/JPEG format.',
    ],
    dos: [
      'Use a plain white background and clear front-facing photo.',
      'Keep supporting Aadhaar/ID PDFs cleanly below 300 KB.',
    ],
    donts: [
      'Do not wear sunglasses, hats, or use mobile beauty filters.',
      'Do not upload password-protected PDF documents.',
    ],
    faqs: [
      {
        q: 'What is the PAN card photo size for UTIITSL vs NSDL?',
        a: 'UTIITSL expects 213 × 213 px (JPG under 30 KB). Protean/NSDL accepts JPG up to 50 KB.',
      },
      {
        q: 'What size should my PAN Aadhaar proof PDF be?',
        a: 'Both NSDL and UTIITSL typically enforce a 300 KB PDF limit for identity/address proof.',
      },
      {
        q: 'What DPI should I select for UTIITSL PAN signature?',
        a: 'UTIITSL specifies 600 DPI (400 × 200 px, JPG under 60 KB) for the signature and 300 DPI (213 × 213 px, under 30 KB) for the photo. Select the matching DPI in our dropdown above.',
      },
    ],
  },
  {
    slug: 'indian-passport',
    name: 'Indian Passport Photo Size Resizer',
    shortName: 'Passport Photo',
    category: 'Govt ID',
    conductingBody: 'Passport Seva (MEA)',
    summary:
      'Resize your Indian passport photograph to exact 2×2 inch (51×51 mm) square proportions with a clean white background.',
    popular: true,
    photo: {
      label: 'Passport Photo (2×2 inch)',
      widthPx: 600,
      heightPx: 600,
      cmSize: '51 mm × 51 mm (2" × 2")',
      minKB: 20,
      maxKB: 200,
      format: 'JPG',
      notes: 'Plain white background, neutral expression, eyes open, both ears visible, face occupying 70–80% of the frame.',
    },
    signature: {
      label: 'Applicant Signature',
      widthPx: 400,
      heightPx: 150,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Black or blue ink on clean white paper for digital forms/affidavits.',
    },
    pdfNote: 'Supporting annexures/documents uploaded on Passport Seva portals should generally be clear PDFs under 1 MB (or 200–300 KB for fast upload).',
    ageDefaults: {
      minAge: 0,
      maxAge: 99,
      cutoffNote: 'There is no minimum or maximum age to apply for an Indian passport.',
    },
    mistakes: [
      'Uploading a rectangular 3.5×4.5 cm photo instead of square 2×2 inch proportions.',
      'Heavy shadow behind the head or glasses glare.',
      'Excessive smiling or tilted head posture.',
    ],
    dos: [
      'Use bright even daylight facing a plain white wall.',
      'Keep head centered and eyes looking straight into the camera.',
    ],
    donts: [
      'Do not use AI-retouched or filtered selfies.',
      'Do not crop out the top of your hair or chin.',
    ],
    faqs: [
      {
        q: 'What is the exact Indian passport photo size?',
        a: 'Standard Indian passport photos are square 2 × 2 inches (51 × 51 mm, e.g., 600 × 600 px at 300 DPI) on a plain white background.',
      },
      {
        q: 'Can I print multiple copies on a 4×6 or A4 sheet?',
        a: 'Yes! Use our free Passport Photo Print Sheet Maker to arrange 4, 6, or 8 copies ready for printing.',
      },
      {
        q: 'Are spectacles or white shirts allowed in Indian passport photos?',
        a: 'Remove spectacles to avoid glare rejections, and wear a medium or dark solid-coloured top so your shoulders contrast cleanly against the mandatory white background.',
      },
    ],
  },
  {
    slug: 'driving-licence',
    name: 'Sarathi Parivahan Photo & Signature Resizer (Driving Licence)',
    shortName: 'Sarathi / DL',
    category: 'Govt ID',
    conductingBody: 'Parivahan Sewa (MoRTH)',
    summary:
      'Resize your Sarathi Parivahan Driving Licence & Learner Licence photo and signature strictly under 20 KB JPG in seconds.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 5,
      maxKB: 20,
      format: 'JPG',
      notes: 'Sarathi Parivahan strictly enforces a 20 KB maximum for both photo and signature.',
    },
    signature: {
      label: 'Signature',
      widthPx: 256,
      heightPx: 128,
      cmSize: '256 × 128 px',
      minKB: 5,
      maxKB: 20,
      format: 'JPG',
      notes: 'Clear black ink signature on white unruled paper strictly under 20 KB.',
    },
    pdfNote: 'Age proof, address proof, and Form 1A uploaded to Parivahan must typically be clear PDFs under 200 KB–500 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 99,
      cutoffNote: 'Minimum 16 yrs (gearless ≤50cc), 18 yrs (LMV/MCWG), and 20 yrs (commercial transport licence).',
    },
    mistakes: [
      'Photo or signature file size over 20 KB — Sarathi Parivahan blocks upload immediately.',
      'Dark or blurry phone photo of signature failing RTO officer approval.',
      'Uploading a PNG screenshot or PDF into the JPG photo/signature slot.',
    ],
    dos: [
      'Keep both photo and signature strictly between 5 KB and 20 KB in JPG format.',
      'Use our white background cleaner and Auto-Trim for crisp RTO signature approval.',
      'Compress Form 1A, age proof, and address proof PDFs cleanly under 200 KB–500 KB.',
    ],
    donts: [
      'Do not upload PNG, WebP, or PDF files into the photo/signature boxes.',
      'Do not wear sunglasses, caps, or tilted angles in your Driving Licence photo.',
    ],
    faqs: [
      {
        q: 'What is the maximum photo and signature size for Sarathi Parivahan?',
        a: 'Both the photograph and signature must be in JPG/JPEG format and strictly under 20 KB (generally 5–20 KB).',
      },
      {
        q: 'Why does Parivahan reject my Driving Licence photo even below 20 KB?',
        a: 'Most rejections happen because the file is actually a PNG renamed to .jpg, or the background is too dark/cropped awkwardly. Our tool outputs a genuine JPEG with proper dimensions.',
      },
      {
        q: 'What PDF size limit does Sarathi Parivahan allow for supporting documents?',
        a: 'Address proof, age proof, and medical Form 1A are generally uploaded as clear, unencrypted PDFs under 200 KB–500 KB.',
      },
    ],
  },
  {
    slug: 'sbi-po-clerk',
    name: 'SBI PO / Clerk Photo, Signature & Declaration',
    shortName: 'SBI PO/Clerk',
    category: 'Banking',
    conductingBody: 'State Bank of India (SBI)',
    summary:
      'Complete SBI PO, Junior Associate (Clerk), and CBO upload kit: Photo, Signature, Left Thumb Impression, and Handwritten Declaration.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 200,
      heightPx: 230,
      cmSize: '200 × 230 px (4.5×3.5 cm)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Recent passport-style colour photo on a light/white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 140,
      heightPx: 60,
      cmSize: '140 × 60 px',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running handwriting signature with black ink on white paper. Avoid ALL CAPS.',
    },
    extra: [
      {
        label: 'Left Thumb Impression',
        widthPx: 240,
        heightPx: 240,
        cmSize: '240 × 240 px (3×3 cm)',
        minKB: 20,
        maxKB: 50,
        format: 'JPG',
        notes: 'Clear black or blue ink impression on white paper.',
      },
      {
        label: 'Handwritten Declaration',
        widthPx: 800,
        heightPx: 400,
        cmSize: '800 × 400 px (10×5 cm)',
        minKB: 50,
        maxKB: 100,
        format: 'JPG',
        notes: 'Write in English with black ink on white paper (not block letters).',
      },
    ],
    pdfNote: 'Keep graduation marksheets and category certificates as clear PDFs under 500 KB when needed.',
    ageDefaults: {
      minAge: 20,
      maxAge: 30,
      cutoffNote: 'SBI PO is typically 21–30 years; SBI Clerk is 20–28 years (relaxation for OBC/SC/ST/PwBD).',
    },
    mistakes: [
      'Uploading a signature written in ALL CAPS (capital letters).',
      'Wrong dimensions on the 800×400 px handwritten declaration causing blurred preview.',
      'Swapping the Left Thumb Impression and Signature files during upload.',
    ],
    dos: [
      'Verify each file size before uploading: Photo 20–50 KB, Sign 10–20 KB, Thumb 20–50 KB, Declaration 50–100 KB.',
      'Write the handwritten declaration in black ink in your normal running handwriting on plain white paper.',
      'Use Fit Full mode with Auto-Trim for the signature and thumb impression so they stay crisp.',
    ],
    donts: [
      'Do not use blue ink for the SBI handwritten declaration (black ink is specified).',
      'Do not upload a smudged or faint thumb impression or ruled notebook photo.',
    ],
    faqs: [
      {
        q: 'What is the SBI handwritten declaration size?',
        a: '800 × 400 px in JPG format, strictly between 50 KB and 100 KB, written in black ink on white paper in English.',
      },
      {
        q: 'What is the SBI PO / Clerk photo and signature size?',
        a: 'Passport photo: 200 × 230 px (20–50 KB, JPG). Signature: 140 × 60 px (10–20 KB, JPG).',
      },
      {
        q: 'What is the SBI left thumb impression dimension?',
        a: '240 × 240 px (3 × 3 cm at 200 DPI) in JPG format strictly between 20 KB and 50 KB.',
      },
    ],
  },
  {
    slug: 'tnpsc',
    name: 'TNPSC Group 1, 2 & 4 Photo & Signature',
    shortName: 'TNPSC',
    category: 'State PSC',
    conductingBody: 'Tamil Nadu Public Service Commission (TNPSC)',
    summary:
      'Resize your TNPSC OTR, Group 1, Group 2, and Group 4 photograph (with optional Name & Date) and signature accurately.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      nameDateDefault: true,
      notes: 'TNPSC requires recent passport photos with plain white background and Name & Date printed cleanly at the bottom.',
    },
    signature: {
      label: 'Signature',
      widthPx: 360,
      heightPx: 120,
      cmSize: '6 cm × 2 cm',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Sign on white unruled paper using black or blue ink strictly between 10 KB and 20 KB.',
    },
    pdfNote: 'Educational, community, and PSTM certificates are uploaded as PDFs under 200 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 32,
      cutoffNote: 'General limit varies by post (often 32 yrs for OC; higher or no upper limit for reserved categories in TN).',
    },
    mistakes: [
      'Forgetting the Name & Date of photo bar at the bottom of the photograph.',
      'Signature exceeding the strict 20 KB ceiling on the TNPSC OTR portal.',
      'Uploading PSTM or community certificates over the 200 KB PDF limit.',
    ],
    dos: [
      'Add a crisp Name & Date strip on the white bar below your face without covering your chin.',
      'Keep your signature cleanly cropped between 10 KB and 20 KB in JPG format.',
      'Compress educational, community, and PSTM certificates cleanly under 200 KB PDF.',
    ],
    donts: [
      'Do not upload photos older than 3 months.',
      'Do not sign on ruled notebook paper or with faint ink.',
    ],
    faqs: [
      {
        q: 'Is Name and Date required on the TNPSC photo?',
        a: 'Yes, TNPSC commonly mandates candidate Name and Date of Photo printed clearly on a white strip at the bottom.',
      },
      {
        q: 'What is the exact photo and signature size for TNPSC Group 1, 2 & 4?',
        a: 'Photo: 3.5 × 4.5 cm JPG (20 KB–50 KB). Signature: 6 × 2 cm JPG (10 KB–20 KB).',
      },
      {
        q: 'What PDF size does TNPSC allow for uploaded certificates?',
        a: 'Educational, community, and PSTM certificates are typically required as clear PDFs under 200 KB.',
      },
    ],
  },
  {
    slug: 'rpsc',
    name: 'RPSC RAS / SI / Teacher Photo & Signature',
    shortName: 'RPSC',
    category: 'State PSC',
    conductingBody: 'Rajasthan Public Service Commission (RPSC / SSO)',
    summary:
      'Format your RPSC and Rajasthan SSO portal photo (50–100 KB) and signature (20–50 KB) quickly.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 50,
      maxKB: 100,
      format: 'JPG',
      notes: 'Rajasthan SSO portals typically require photos between 50 KB and 100 KB.',
    },
    signature: {
      label: 'Signature',
      widthPx: 350,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clean dark ink signature on white paper strictly between 20 KB and 50 KB.',
    },
    pdfNote: 'OTR/counselling certificates are typically uploaded as clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 40,
      cutoffNote: 'General male limit is typically 21–40 years (additional relaxation for Rajasthan reserved/female categories).',
    },
    mistakes: [
      'Uploading a photo smaller than 50 KB — Rajasthan SSO portals strictly reject files below 50 KB.',
      'Uploading a signature smaller than 20 KB or over 50 KB.',
      'Using an outdated photo with dark studio shadows behind the head.',
    ],
    dos: [
      'Keep your passport photo strictly between 50 KB and 100 KB JPG (3.5 × 4.5 cm).',
      'Keep your signature crisp between 20 KB and 50 KB JPG using our white-background cleaner.',
      'Verify your Rajasthan SSO OTR profile preview before paying the application fee.',
    ],
    donts: [
      'Do not wear sunglasses, caps, or tinted lenses.',
      'Do not upload PNG files renamed to .jpg on the SSO recruitment portal.',
    ],
    faqs: [
      {
        q: 'Why does Rajasthan SSO reject my 30 KB photo?',
        a: 'RPSC/SSO forms typically enforce a minimum of 50 KB for photos (50–100 KB) and 20 KB for signatures (20–50 KB).',
      },
      {
        q: 'What is the RPSC signature size limit?',
        a: 'Your signature must be in JPG format strictly between 20 KB and 50 KB on plain white paper.',
      },
      {
        q: 'Can I use this same preset for RSMSSB / Rajasthan Police forms?',
        a: 'Yes — most recruitment forms submitted through the Rajasthan SSO portal share the same 50–100 KB photo and 20–50 KB signature rules.',
      },
    ],
  },
  {
    slug: 'mppsc',
    name: 'MPPSC State Service Photo & Signature',
    shortName: 'MPPSC',
    category: 'State PSC',
    conductingBody: 'Madhya Pradesh Public Service Commission (MPPSC)',
    summary:
      'Resize your MPPSC Prelims/Mains passport photo and signature cleanly to exact 25–200 KB portal limits.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 25,
      maxKB: 200,
      format: 'JPG',
      nameDateDefault: true,
      notes: 'Clear colour photo with Name & Date of photo recommended on a white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 100,
      format: 'JPG',
      notes: 'Clear black/blue ink signature on plain white paper.',
    },
    pdfNote: 'Domicile/category certificates are generally uploaded as clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 40,
      cutoffNote: 'General category upper limit is typically 40 years (33 for uniformed posts; relaxations for MP reserved categories).',
    },
    mistakes: [
      'Low-light or blurred signatures with dark grey paper shadows.',
      'Missing Name & Date on the photo when requested by the exam cycle.',
      'Uploading a file below 25 KB or above 200 KB on the MP Online portal.',
    ],
    dos: [
      'Use a clean white background and even front lighting with both ears visible.',
      'Add your full Name & Date of Photo on the white bottom strip without covering your chin.',
      'Keep your signature sharp and dark on plain unruled white paper (10–100 KB JPG).',
    ],
    donts: [
      'Do not submit PNG or WebP files into JPG upload slots.',
      'Do not use heavily filtered selfies or cropped group photos.',
    ],
    faqs: [
      {
        q: 'What is the MPPSC photo size requirement?',
        a: 'MPPSC typically accepts JPG photographs between 25 KB and 200 KB (3.5 × 4.5 cm) and signatures between 10 KB and 100 KB.',
      },
      {
        q: 'Is Name and Date required on the MPPSC photograph?',
        a: 'Yes — MPPSC commonly expects your full Name and the Date the photograph was taken on a clean white strip at the bottom.',
      },
      {
        q: 'What PDF size limit applies to MPPSC domicile or category certificates?',
        a: 'Supporting certificates are generally uploaded as clear, unencrypted PDFs under 200 KB–300 KB.',
      },
    ],
  },
  {
    slug: 'kpsc',
    name: 'KPSC KAS / FDA / SDA Photo & Signature',
    shortName: 'KPSC',
    category: 'State PSC',
    conductingBody: 'Karnataka Public Service Commission (KPSC)',
    summary:
      'Resize your KPSC photo and signature cleanly under 50 KB for smooth Seva Sindhu / KPSC portal submission.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Recent passport-size colour photo with plain white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 120,
      cmSize: 'Horizontal signature',
      minKB: 5,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear black ink signature on plain white paper.',
    },
    pdfNote: 'Rural/Kannada medium/caste certificates are generally uploaded as PDFs under 200 KB–500 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 35,
      cutoffNote: 'General Merit upper limit is typically 35 years (38 for 2A/2B/3A/3B, 40 for SC/ST/Cat-1).',
    },
    mistakes: [
      'Uploading scanned certificates over the portal PDF size limit.',
      'Submitting blurry or oversized (> 50 KB) photo and signature files.',
      'Using a coloured or patterned wall background instead of plain white.',
    ],
    dos: [
      'Keep both photo and signature crisp under 50 KB in genuine JPG format.',
      'Use Auto-Trim and Clean White Background on your signature for clear black-on-white strokes.',
      'Compress Kannada medium, rural, and caste certificates under 200–500 KB PDF.',
    ],
    donts: [
      'Do not use heavily filtered mobile photos or sunglasses.',
      'Do not leave wide blank margins around your signature.',
    ],
    faqs: [
      {
        q: 'What is the KPSC photo size limit?',
        a: 'Standard KPSC forms (KAS, FDA, SDA) accept JPG photos of 3.5 × 4.5 cm strictly under 50 KB (10–50 KB).',
      },
      {
        q: 'What is the KPSC signature size limit?',
        a: 'Your signature must be in JPG format under 50 KB (5–50 KB), signed cleanly in black ink on plain white paper.',
      },
      {
        q: 'What PDF size should KPSC supporting certificates be?',
        a: 'Rural, Kannada medium, and category certificates are generally kept under 200 KB–500 KB in clear PDF format.',
      },
    ],
  },
  {
    slug: 'gate',
    name: 'GATE Photo & Signature Resizer (GOAPS)',
    shortName: 'GATE',
    category: 'Entrance',
    conductingBody: 'IITs / IISc (GOAPS Portal)',
    summary:
      'Format your GATE photograph and signature to exact GOAPS portal pixel and KB requirements.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 480,
      heightPx: 640,
      cmSize: '3.5 cm × 4.5 cm (3:4 ratio)',
      minKB: 5,
      maxKB: 600,
      format: 'JPG',
      notes: 'GOAPS strictly checks that your face occupies 60–70% of the frame against a plain white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 560,
      heightPx: 160,
      cmSize: 'Ratio 1:2.75 to 1:3.75',
      minKB: 3,
      maxKB: 300,
      format: 'JPG',
      notes: 'Black or dark blue ink on plain white paper. GOAPS enforces a wide horizontal aspect ratio.',
    },
    pdfNote: 'Category, PwD, and eligibility PDFs are generally required between 10 KB and 300 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 99,
      cutoffNote: 'There is no age limit to appear for GATE.',
    },
    mistakes: [
      'Signature aspect ratio too tall/square — GOAPS specifically requires a wide horizontal strip.',
      'Face occupying less than 60% of the photo height (too zoomed out).',
      'Strong shadows on the face or wall causing GOAPS automated photo scrutiny to flag defects.',
    ],
    dos: [
      'Use a clean white background and zoom slightly so your face fills 60–70% of the frame.',
      'Crop your signature into a wide horizontal box (such as 560 × 160 px) using black or dark blue ink.',
      'Keep category/PwD certificates clear and unencrypted between 10 KB and 300 KB PDF.',
    ],
    donts: [
      'Do not wear sunglasses, caps, or headphones in the photograph.',
      'Do not sign vertically or inside a square box for GOAPS.',
    ],
    faqs: [
      {
        q: 'What is the GATE signature aspect ratio?',
        a: 'GOAPS requires a wide horizontal signature (1:2.75 to 1:3.75 ratio, e.g., 560 × 160 px) in JPG format between 3 KB and 300 KB.',
      },
      {
        q: 'What are the GATE passport photo dimensions?',
        a: 'A 3:4 portrait JPG (such as 480 × 640 px) between 5 KB and 600 KB on a plain white background with 60–70% face coverage.',
      },
      {
        q: 'Why does GATE mark my photo or signature as "Defective"?',
        a: 'The top reasons are dark/patterned backgrounds, shadows behind the head, tinted glasses, small face framing, or a signature that does not fill the wide horizontal box cleanly.',
      },
    ],
  },
  {
    slug: 'cuet-ug',
    name: 'CUET UG Photo & Signature Resizer',
    shortName: 'CUET UG',
    category: 'Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    summary:
      'Resize your CUET UG photograph (10–200 KB) and signature (4–30 KB) cleanly for NTA online registration.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 413,
      heightPx: 531,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 200,
      format: 'JPG',
      notes: '80% face coverage (without mask), ears visible, plain white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 350,
      heightPx: 150,
      cmSize: 'Horizontal signature',
      minKB: 4,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear signature on white paper with black/blue ink strictly between 4 KB and 30 KB.',
    },
    pdfNote: 'Category / PwBD certificates must be uploaded as clear PDFs between 50 KB and 300 KB.',
    ageDefaults: {
      minAge: 15,
      maxAge: 99,
      cutoffNote: 'There is no age limit for appearing in CUET UG; check individual university rules.',
    },
    mistakes: [
      'Signature exceeding the strict 30 KB NTA limit.',
      'Uploading a PNG screenshot instead of genuine JPG/JPEG.',
      'Wearing tinted glasses, masks, or caps that hide facial features.',
    ],
    dos: [
      'Keep your face centered against a plain white background with 80% face coverage.',
      'Use Auto-Trim and Clean White Background so your signature stays sharp inside 4–30 KB.',
      'Keep category/PwBD certificates ready as readable PDFs between 50 KB and 300 KB.',
    ],
    donts: [
      'Do not use dark shadows or heavy mobile beauty filters.',
      'Do not submit a signature smaller than 4 KB or written in faint pencil.',
    ],
    faqs: [
      {
        q: 'What is the CUET UG photo and signature size?',
        a: 'Photo: 10 KB–200 KB (3.5 × 4.5 cm, JPG). Signature: 4 KB–30 KB (JPG).',
      },
      {
        q: 'What is the PDF size limit for CUET UG category certificates?',
        a: 'Category and PwBD certificates must typically be uploaded in unencrypted PDF format between 50 KB and 300 KB.',
      },
      {
        q: 'Is Name and Date required on the CUET UG photo?',
        a: 'Check the latest NTA CUET UG information bulletin — most cycles ask for a plain white-background photo with 80% face coverage, and you can toggle the Name & Date bar if required.',
      },
    ],
  },
  {
    slug: 'wbcs',
    name: 'WBPSC / WBCS Photo and Signature Size Resizer',
    shortName: 'WBCS / WBPSC',
    category: 'State PSC',
    conductingBody: 'West Bengal Public Service Commission (WBPSC)',
    summary:
      'Exact WBPSC photo and signature size resizer for WBCS, Clerkship & Misc exams — photo 20–100 KB (3.5×4.5 cm) and signature 10–20 KB JPG.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 100,
      format: 'JPG',
      notes: 'Clear colour passport photo with plain light/white background and both ears visible.',
    },
    signature: {
      label: 'Signature',
      widthPx: 354,
      heightPx: 142,
      cmSize: '6.0 cm × 3.0 cm',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Sign on white unruled paper with black ink pen strictly between 10 KB and 20 KB.',
    },
    pdfNote: 'Keep educational/caste certificates ready as clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 36,
      cutoffNote: 'General upper limit is typically 36 years for Group A/C (39 for Group B; relaxations apply for WB reserved categories).',
    },
    mistakes: [
      'Signature exceeding 20 KB during WBPSC OTR upload.',
      'Low-contrast greyish paper photo of the signature causing verification failure.',
      'Uploading a photo under 20 KB or over 100 KB on the WBPSC portal.',
    ],
    dos: [
      'Use our white background cleaner and Auto-Trim so the signature is crisp black on white.',
      'Keep the passport photo between 20 KB and 100 KB at 3.5 × 4.5 cm ratio.',
      'Double-check your final JPG preview before submitting your WBCS/Clerkship form.',
    ],
    donts: [
      'Do not sign in block/capital letters.',
      'Do not use heavily filtered selfies or dark studio shadows.',
    ],
    faqs: [
      {
        q: 'What is the WBPSC / WBCS photo and signature size?',
        a: 'Photo: 20 KB–100 KB (3.5×4.5 cm, JPG). Signature: 10 KB–20 KB (6×3 cm ratio, JPG).',
      },
      {
        q: 'Can I use this same preset for WBPSC Clerkship and Miscellaneous exams?',
        a: 'Yes — WBPSC generally applies the same photo (20–100 KB) and signature (10–20 KB) standards across WBCS, Clerkship, and Miscellaneous forms.',
      },
      {
        q: 'Why is my WBPSC signature getting rejected as unclear?',
        a: 'Trim extra empty paper around your signature using Auto-Trim and boost Paper Whiteness so the black ink strokes stay sharp even below 20 KB.',
      },
    ],
  },
  {
    slug: 'opsc',
    name: 'OPSC OCS / ASO Photo & Signature Resizer',
    shortName: 'OPSC',
    category: 'State PSC',
    conductingBody: 'Odisha Public Service Commission (OPSC)',
    summary:
      'Format your OPSC Civil Services (OCS), ASO, and Odisha govt exam photo, signature, and left thumb impression cleanly.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 100,
      format: 'JPG',
      notes: 'Recent passport-size colour photo with plain white/light background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 20,
      maxKB: 100,
      format: 'JPG',
      notes: 'Full running signature with black/blue ink on plain white paper.',
    },
    extra: [
      {
        label: 'Left Thumb Impression',
        widthPx: 240,
        heightPx: 240,
        cmSize: 'Square impression',
        minKB: 20,
        maxKB: 100,
        format: 'JPG',
        notes: 'Clear non-smudged thumb impression on white paper.',
      },
    ],
    pdfNote: 'Supporting documents/certificates are generally uploaded as PDFs under 200 KB–500 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 38,
      cutoffNote: 'General upper age limit is typically 38 years (relaxations for SEBC/SC/ST/Women/PwD).',
    },
    mistakes: [
      'Uploading files smaller than 20 KB when OPSC enforces a 20 KB minimum.',
      'Submitting a smudged or faint left thumb impression that fails scrutiny.',
      'Uploading a PNG screenshot instead of genuine JPG/JPEG format.',
    ],
    dos: [
      'Keep photo, signature, and left thumb impression cleanly between 20 KB and 100 KB JPG.',
      'Sign on plain unruled white paper with a dark black/blue ballpoint pen.',
      'Compress supporting certificates cleanly under 200 KB–500 KB PDF.',
    ],
    donts: [
      'Do not upload dark, tilted, or smudged thumb impressions.',
      'Do not leave large blank margins around your signature.',
    ],
    faqs: [
      {
        q: 'What is the OPSC photo and signature KB range?',
        a: 'OPSC typically accepts JPG files between 20 KB and 100 KB for photo, signature, and left thumb impression.',
      },
      {
        q: 'What is the OPSC left thumb impression size?',
        a: 'Use a clean 240 × 240 px square JPG impression between 20 KB and 100 KB with crisp visible ridges.',
      },
      {
        q: 'Why does OPSC reject my 12 KB signature?',
        a: 'OPSC enforces a minimum 20 KB file size on many posts. Set Min KB to 20 in our tool above to keep it safely within 20–100 KB.',
      },
    ],
  },
  {
    slug: 'tspsc',
    name: 'TGPSC / TSPSC Photo & Signature Resizer',
    shortName: 'TGPSC / TSPSC',
    category: 'State PSC',
    conductingBody: 'Telangana Public Service Commission (TGPSC)',
    summary:
      'Resize your Telangana PSC (Group 1, 2, 3, 4 & OTR) photo and signature accurately in seconds.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear front-facing passport photo against plain light background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear black ink signature on plain white paper strictly under 30 KB.',
    },
    pdfNote: 'Educational, study, and caste certificates are typically uploaded as clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 46,
      cutoffNote: 'General upper limit in Telangana notifications is often up to 44–46 years depending on the post.',
    },
    mistakes: [
      'Uploading a photo over 50 KB or signature over 30 KB on the TGPSC OTR portal.',
      'Uploading screenshots or cropped ID card scans instead of a proper passport photo.',
      'Submitting a dim or blurry phone photo of the signature.',
    ],
    dos: [
      'Keep photo 10–50 KB (3.5 × 4.5 cm) and signature 10–30 KB strictly in JPG format.',
      'Use Auto-Trim and Clean White Background for crisp signature contrast.',
      'Keep educational, study, and caste PDFs clear and unencrypted under 200–300 KB.',
    ],
    donts: [
      'Do not upload screenshots, selfies, or cropped ID card scans as your photo.',
      'Do not sign on ruled notebook paper or with faint gel ink.',
    ],
    faqs: [
      {
        q: 'What is the TGPSC / TSPSC photo size limit?',
        a: 'Photo: 10–50 KB (3.5 × 4.5 cm, JPG). Signature: 10–30 KB (JPG).',
      },
      {
        q: 'Can I use this preset for TGPSC Group 1, 2, 3, and 4?',
        a: 'Yes — TGPSC/TSPSC uses the same OTR photo (10–50 KB) and signature (10–30 KB) format across Group 1, 2, 3, and 4 recruitments.',
      },
      {
        q: 'What PDF size limit applies to Telangana PSC certificates?',
        a: 'Study, educational, and caste certificates are typically uploaded as clear, readable PDFs under 200 KB–300 KB.',
      },
    ],
  },
  {
    slug: 'appsc',
    name: 'APPSC Group 1 & 2 Photo & Signature Resizer',
    shortName: 'APPSC',
    category: 'State PSC',
    conductingBody: 'Andhra Pradesh Public Service Commission (APPSC)',
    summary:
      'Format your APPSC OTPR, Group 1, Group 2, and Village Secretariat photo (under 50 KB) and signature (under 30 KB).',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Plain white background, recent colour passport photo.',
    },
    signature: {
      label: 'Signature',
      widthPx: 280,
      heightPx: 120,
      cmSize: '3.5 cm × 1.5 cm',
      minKB: 5,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear black ink signature on plain white paper under 30 KB.',
    },
    pdfNote: 'Certificates uploaded to APPSC OTPR are generally clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 42,
      cutoffNote: 'General upper limit is typically 42 years (relaxations apply for BC/SC/ST/EWS/PwD).',
    },
    mistakes: [
      'Oversized photo (> 50 KB) or signature (> 30 KB) failing OTPR validation.',
      'Uploading a dark background or tilted selfie instead of a plain white-background photo.',
      'Leaving excess empty paper around the signature so it looks tiny.',
    ],
    dos: [
      'Use genuine JPG format under 50 KB for photo and under 30 KB for signature.',
      'Use Auto-Trim on your signature so black ink fills the 3.5 × 1.5 cm box cleanly.',
      'Compress certificates uploaded to APPSC OTPR cleanly under 200–300 KB PDF.',
    ],
    donts: [
      'Do not leave large blank white borders around the signature.',
      'Do not upload PNG or WebP files renamed to .jpg.',
    ],
    faqs: [
      {
        q: 'What is the APPSC OTPR photo and signature limit?',
        a: 'Standard APPSC OTPR accepts JPG photos up to 50 KB (10–50 KB) and signatures up to 30 KB (5–30 KB).',
      },
      {
        q: 'Does this preset work for APPSC Group 1, Group 2 & Village Secretariat?',
        a: 'Yes — all applications linked through APPSC OTPR share the same photo and signature upload dimensions.',
      },
      {
        q: 'Why does APPSC reject my signature even below 30 KB?',
        a: 'Usually due to grey shadows on paper, wrong file format (PNG instead of JPG), or cropping too far out. Use Clean White Background and Auto-Trim above.',
      },
    ],
  },
  {
    slug: 'gpsc',
    name: 'GPSC / OJAS Photo & Signature Resizer',
    shortName: 'GPSC / OJAS',
    category: 'State PSC',
    conductingBody: 'Gujarat Public Service Commission (GPSC / OJAS)',
    summary:
      'Strict 15 KB photo and signature resizer tailored for GPSC and Gujarat OJAS online recruitment portals.',
    popular: false,
    photo: {
      label: 'OJAS Photograph',
      widthPx: 200,
      heightPx: 240,
      cmSize: '5 cm × 3.6 cm (under 15 KB)',
      minKB: 5,
      maxKB: 15,
      format: 'JPG',
      notes: 'Gujarat OJAS portals enforce one of the strictest limits in India: strictly under 15 KB!',
    },
    signature: {
      label: 'OJAS Signature',
      widthPx: 280,
      heightPx: 100,
      cmSize: '2.5 cm × 7.5 cm (under 15 KB)',
      minKB: 4,
      maxKB: 15,
      format: 'JPG',
      notes: 'Clean black ink signature on white unruled paper strictly under 15 KB.',
    },
    pdfNote: 'Educational & category PDFs should generally stay crisp under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 20,
      maxAge: 35,
      cutoffNote: 'General male upper limit is typically 35 years (relaxation for female & Gujarat reserved categories).',
    },
    mistakes: [
      'Uploading a 20–50 KB photo — Gujarat OJAS strictly rejects anything above 15 KB instantly.',
      'Uploading a blurry signature because too much blank white paper was left around it.',
      'Submitting PNG/WebP images instead of genuine JPG format on OJAS.',
    ],
    dos: [
      'Keep both photo and signature strictly between 5 KB and 15 KB JPG using this preset.',
      'Use Auto-Trim and Clean White Background so signature strokes remain sharp below 15 KB.',
      'Preview the downloaded 5 × 3.6 cm photo before submitting your GPSC or OJAS form.',
    ],
    donts: [
      'Do not upload PNG files or screenshots on OJAS.',
      'Do not wear sunglasses, caps, or heavy filters in your OJAS photograph.',
    ],
    faqs: [
      {
        q: 'Why does OJAS / GPSC reject my 30 KB photo?',
        a: 'Gujarat OJAS strictly enforces one of the smallest caps in India: both photograph and signature must be in JPG format strictly under 15 KB.',
      },
      {
        q: 'What are the exact OJAS photo and signature dimensions?',
        a: 'Photo: 5 cm high × 3.6 cm wide (5–15 KB JPG). Signature: 2.5 cm high × 7.5 cm wide (4–15 KB JPG).',
      },
      {
        q: 'Can I use this preset for Gujarat Police, Talati, and Clerk OJAS forms?',
        a: 'Yes — nearly all Gujarat government recruitments hosted on OJAS use this exact under-15 KB photo and signature rule.',
      },
    ],
  },
  {
    slug: 'hpsc',
    name: 'HPSC HCS / HSSC Photo & Signature Resizer',
    shortName: 'HPSC / HSSC',
    category: 'State PSC',
    conductingBody: 'Haryana Public Service Commission (HPSC / HSSC)',
    summary:
      'Resize your Haryana HPSC/HSSC passport photo and signature cleanly for smooth online application upload.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 20,
      maxKB: 100,
      format: 'JPG',
      notes: 'Plain white background, recent colour passport photograph.',
    },
    signature: {
      label: 'Signature',
      widthPx: 300,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear black/blue ink signature on white paper.',
    },
    pdfNote: 'Supporting certificates (Parivar Pehchan Patra / marksheets / caste) should be clear PDFs under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 18,
      maxAge: 42,
      cutoffNote: 'General limit for HCS/most Haryana govt exams is typically 18–42 years (relaxations for reserved categories).',
    },
    mistakes: [
      'Uploading dark mobile scans of certificates above the portal PDF KB cap.',
      'Submitting a photo smaller than 20 KB or larger than 100 KB.',
      'Uploading a faint or crooked signature with heavy shadows.',
    ],
    dos: [
      'Use bright daylight and a clean white wall background for the passport photo (20–100 KB JPG).',
      'Clean and crop your signature neatly between 10 KB and 50 KB JPG.',
      'Compress PPP (Parivar Pehchan Patra), marksheets, and caste PDFs under 200–300 KB.',
    ],
    donts: [
      'Do not wear dark glasses, caps, or heavy filters.',
      'Do not upload password-protected PDF documents.',
    ],
    faqs: [
      {
        q: 'What is the HPSC / HSSC photo and signature size limit?',
        a: 'Typically 20 KB–100 KB (3.5 × 4.5 cm, JPG) for the photograph and 10 KB–50 KB (JPG) for the signature.',
      },
      {
        q: 'Does this preset work for Haryana CET and HCS forms?',
        a: 'Yes — both HPSC (HCS) and HSSC (CET/Group C & D) follow standard JPG portrait photo and horizontal signature formatting.',
      },
      {
        q: 'What PDF limit should I use for Parivar Pehchan Patra and certificates?',
        a: 'Keep supporting documents as crisp, unencrypted A4 PDFs under 200 KB–300 KB for instant upload.',
      },
    ],
  },
  {
    slug: 'agniveer',
    name: 'Agniveer Army / Navy / Air Force Photo & Signature',
    shortName: 'Agniveer Army',
    category: 'National',
    conductingBody: 'Join Indian Army / Navy / IAF',
    summary:
      'Resize your Agniveer Army photo (5–20 KB) & signature (5–10 KB), plus Navy and Air Force Agniveer Vayu (10–50 KB) images cleanly.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 5,
      maxKB: 20,
      format: 'JPG',
      notes: 'Join Indian Army often requires 5–20 KB; Agniveer Vayu (IAF) accepts 10–50 KB (with Name & Date slate). Adjust Max KB if applying for IAF.',
    },
    signature: {
      label: 'Signature',
      widthPx: 280,
      heightPx: 120,
      cmSize: 'Horizontal signature',
      minKB: 5,
      maxKB: 10,
      format: 'JPG',
      notes: 'Join Indian Army strictly enforces 5–10 KB signature in JPG format.',
    },
    pdfNote: 'Domicile/10th marksheet PDFs are generally verified at rally or uploaded under 200 KB–300 KB.',
    ageDefaults: {
      minAge: 17,
      maxAge: 21,
      cutoffNote: 'Standard Agniveer age window is 17.5 to 21 years (check exact DOB window in the latest rally notification).',
    },
    mistakes: [
      'Uploading a photo over 20 KB or signature over 10 KB on Join Indian Army.',
      'Forgetting the blackboard/slate Name & Date photo when required by Agniveer Vayu (IAF).',
      'Using a coloured or noisy outdoor background instead of a plain white wall.',
    ],
    dos: [
      'Check whether your wing is Army (strict 5–20 KB / 5–10 KB) or Air Force/Navy (10–50 KB).',
      'Ensure both ears are visible and face is clearly lit with no cap or glasses.',
      'Use Auto-Trim on your signature so it remains sharp even inside the tiny 5–10 KB cap.',
    ],
    donts: [
      'Do not use selfies with fancy backgrounds, hoodies, or sunglasses.',
      'Do not upload PNG files to the Join Indian Army registration portal.',
    ],
    faqs: [
      {
        q: 'What is the Join Indian Army Agniveer photo and signature size?',
        a: 'Photo: 5 KB–20 KB (JPG). Signature: 5 KB–10 KB (JPG).',
      },
      {
        q: 'Is the Agniveer Vayu (Air Force) photo size different from Army?',
        a: 'Yes — Air Force Agniveer Vayu commonly allows 10 KB–50 KB JPG and requires a recent photo holding a slate with your Name and Date of Photo.',
      },
      {
        q: 'What background colour is best for Agniveer Army photos?',
        a: 'Use a plain white or light-coloured background with even front lighting and clean formal appearance.',
      },
    ],
  },
  {
    slug: 'ugc-net',
    name: 'UGC NET Photo & Signature Resizer (NTA)',
    shortName: 'UGC NET',
    category: 'Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    summary:
      'Format your UGC NET passport photograph (10–200 KB) and signature (4–30 KB) cleanly for NTA online registration.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 413,
      heightPx: 531,
      cmSize: '3.5 cm × 4.5 cm',
      minKB: 10,
      maxKB: 200,
      format: 'JPG',
      notes: '80% face coverage (without mask), ears visible, plain white background.',
    },
    signature: {
      label: 'Signature',
      widthPx: 350,
      heightPx: 150,
      cmSize: 'Horizontal signature',
      minKB: 4,
      maxKB: 30,
      format: 'JPG',
      notes: 'Clear black/blue ink signature on white paper strictly between 4 KB and 30 KB.',
    },
    pdfNote: 'Category / PwD / JRF certificates are typically uploaded as PDFs between 50 KB and 300 KB.',
    ageDefaults: {
      minAge: 21,
      maxAge: 30,
      cutoffNote: 'JRF upper limit is typically 30 years (relaxation for OBC/SC/ST/Women/PwD). Assistant Professor / NET has no upper age limit.',
    },
    mistakes: [
      'Signature exceeding the strict 30 KB NTA limit.',
      'Uploading PNG screenshots instead of genuine JPG/JPEG.',
      'Low-light photo or tilted face where both ears are not visible.',
    ],
    dos: [
      'Keep your face centered against a plain white background with 80% face coverage (10–200 KB JPG).',
      'Use Auto-Trim and Clean White Background to keep your signature crisp inside 4–30 KB JPG.',
      'Keep category, PwD, and JRF certificates clear and unencrypted between 50 KB and 300 KB PDF.',
    ],
    donts: [
      'Do not use old blurry photos, masks, or tinted glasses.',
      'Do not sign in capital letters or on ruled notebook paper.',
    ],
    faqs: [
      {
        q: 'What is the UGC NET photo and signature size?',
        a: 'Photo: 10 KB–200 KB (3.5 × 4.5 cm, JPG). Signature: 4 KB–30 KB (JPG).',
      },
      {
        q: 'What PDF size does NTA UGC NET allow for category certificates?',
        a: 'Category, EWS, and PwD certificates are generally uploaded as readable, unencrypted PDFs between 50 KB and 300 KB.',
      },
      {
        q: 'Should I put a black-and-white or colour photo for UGC NET?',
        a: 'NTA allows recent colour or black-and-white photos, though a clear colour passport photo on a plain white background is strongly recommended.',
      },
    ],
  },
  {
    slug: 'voter-id',
    name: 'Voter ID (NVSP / Voters’ Service Portal) Photo Resizer',
    shortName: 'Voter ID (NVSP)',
    category: 'Govt ID',
    conductingBody: 'Election Commission of India (voters.eci.gov.in)',
    summary:
      'Resize your passport photo cleanly for Form 6 (New Voter ID) and Form 8 (EPIC correction/update) on the ECI Voters’ Service Portal / NVSP — JPG format, clean light background, crisp under 2 MB / 200 KB.',
    popular: true,
    photo: {
      label: 'Voter ID Photo (Form 6 / Form 8)',
      widthPx: 413,
      heightPx: 531,
      cmSize: '3.5 cm × 4.5 cm (300 DPI)',
      minKB: 20,
      maxKB: 200,
      format: 'JPG',
      notes: 'Recent unsigned front-facing colour passport photo with a plain white/light background. Crisp under 200 KB passes effortlessly on voters.eci.gov.in (which allows up to 2 MB).',
    },
    signature: {
      label: 'Optional Applicant Signature',
      widthPx: 315,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Not required for standard online Form 6/8 photo uploads, but handy for offline annexures or state verification forms.',
    },
    pdfNote: 'Age proof and address proof (Aadhaar, Passport, DL, Birth Certificate, Utility Bill) on voters.eci.gov.in must be clear JPG/PNG/PDF files under 2 MB (compressing under 300 KB uploads faster on mobile networks).',
    ageDefaults: {
      minAge: 18,
      maxAge: 99,
      cutoffNote: 'Must be 18 years or older on the qualifying date (1 Jan, 1 Apr, 1 Jul, or 1 Oct) under Form 6.',
    },
    mistakes: [
      'Uploading a tilted selfie or dark-background photo — BLO field verification often flags unclear Voter ID photos.',
      'Leaving extra blank walls/shoulders so your printed EPIC card face looks tiny.',
      'Uploading an uncropped multi-MB file that stalls or times out on mobile data during Form 6/8 submission.',
    ],
    dos: [
      'Use a plain white or very light background with natural front lighting so your face prints sharply on the PVC EPIC card.',
      'Crop cleanly to 3.5 × 4.5 cm portrait ratio (both ears visible, neutral expression).',
      'Compress supporting Aadhaar/address proof PDFs cleanly under 300 KB for fast upload.',
    ],
    donts: [
      'Do not wear sunglasses, caps, or heavy mobile beauty filters.',
      'Do not upload a photo with Name & Date text printed on it — Voter ID cards need a clean plain photograph.',
      'Do not submit password-protected PDF documents for address or age proof.',
    ],
    faqs: [
      {
        q: 'What is the photo size for a new Voter ID (Form 6) or correction (Form 8)?',
        a: 'The ECI Voters’ Service Portal (voters.eci.gov.in) accepts JPG/JPEG colour passport photographs up to 2 MB. Sizing to 3.5 × 4.5 cm (413 × 531 px at 300 DPI) between 20 KB and 200 KB ensures crisp printing and instant upload.',
      },
      {
        q: 'Should I add Name and Date on my Voter ID photo?',
        a: 'No. Leave the Name & Date toggle OFF for Voter ID (EPIC) uploads — the Election Commission expects a clean, plain front-facing colour photograph.',
      },
      {
        q: 'Which proof file formats work best on voters.eci.gov.in?',
        a: 'Age and address proofs are accepted as clear JPG, PNG, or unencrypted PDF files (under 2 MB). Keeping them under 300 KB with our PDF Compressor avoids upload timeouts on slower connections.',
      },
    ],
  },
  {
    slug: 'nsp-scholarship',
    name: 'National Scholarship Portal (NSP) Document & Photo Size',
    shortName: 'NSP Scholarship',
    category: 'Govt ID',
    conductingBody: 'National Scholarship Portal (scholarships.gov.in)',
    summary:
      'Resize your passport photo and compress Income, Caste, Domicile, Bonafide, Marksheet & Bank Passbook PDFs cleanly under 200 KB for the National Scholarship Portal (NSP).',
    popular: true,
    photo: {
      label: 'Student Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 10,
      maxKB: 100,
      format: 'JPG',
      notes: 'Clear recent colour passport photo against a plain white/light background for OTR/institute verification.',
    },
    signature: {
      label: 'Student Signature (Optional)',
      widthPx: 315,
      heightPx: 140,
      cmSize: 'Horizontal signature',
      minKB: 10,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clean black or blue ink signature on plain white paper for bonafide/self-declaration forms when requested.',
    },
    pdfNote: 'NSP commonly limits uploaded documents (Domicile, Income, Caste, Fee Receipt, Bonafide Certificate, Previous Year Marksheet, Bank Passbook) to PDF/JPG strictly under 200 KB each.',
    ageDefaults: {
      minAge: 10,
      maxAge: 35,
      cutoffNote: 'Eligibility varies by scheme (Pre-Matric, Post-Matric, Merit-cum-Means, or Central Sector). Check your exact scheme guidelines on scholarships.gov.in.',
    },
    mistakes: [
      'Uploading scanned Income, Caste, or Bonafide PDFs above NSP’s strict 200 KB limit causing instant upload error.',
      'Submitting password-protected e-Aadhaar or blurry bank passbook photos where IFSC/Account Number is unreadable.',
      'Uploading a rotated or dark phone photo of the institute Bonafide certificate that gets marked defective by the nodal officer.',
    ],
    dos: [
      'Compress each certificate (Income, Caste, Domicile, Bonafide, Marksheet, Passbook) cleanly under 200 KB using our PDF Compressor.',
      'Use Scan Grayscale mode for black-and-white printed receipts so text stays crisp under 100–200 KB.',
      'Verify that Account Number, IFSC code, and certificate issuing date/number are clearly readable before uploading.',
    ],
    donts: [
      'Do not upload expired Income or NCL certificates from a previous financial year.',
      'Do not merge unrelated certificates into one PDF unless the portal asks for a single combined file.',
      'Do not submit screenshots with heavy shadows, glare, or cropped borders.',
    ],
    faqs: [
      {
        q: 'What is the maximum document PDF size on the National Scholarship Portal (NSP)?',
        a: 'Most schemes on scholarships.gov.in cap uploaded supporting documents (Income, Caste, Domicile, Bonafide, Marksheet, and Fee Receipt) at 200 KB in PDF or JPG format.',
      },
      {
        q: 'What is the recommended student photo size for NSP?',
        a: 'A clean colour passport-size JPG photo of 3.5 × 4.5 cm (276 × 354 px at 200 DPI) between 10 KB and 100 KB on a plain white/light background works reliably.',
      },
      {
        q: 'Why does an NSP nodal officer mark uploaded documents as defective?',
        a: 'The most common reasons are blurry scans after over-compression, unreadable certificate/issue numbers, expired income certificates, or mismatched bank passbook details. Always inspect your final PDF before submitting.',
      },
    ],
  },
  {
    slug: 'epfo-kyc',
    name: 'EPFO / UAN Portal Photo, Passbook & Cheque Size Resizer',
    shortName: 'EPFO / UAN KYC',
    category: 'Govt ID',
    conductingBody: 'Employees’ Provident Fund Organisation (unifiedportal-mem.epfindia.gov.in)',
    summary:
      'Resize your EPFO UAN member photo (under 100 KB) and bank passbook / cancelled cheque scan (100 KB–500 KB JPG) for smooth PF withdrawal and KYC approval.',
    popular: true,
    photo: {
      label: 'EPFO Member Profile Photo',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 10,
      maxKB: 100,
      format: 'JPG',
      notes: 'Clean front-facing passport photo (JPEG/JPG) showing at least 80% face coverage against a plain light background for your UAN profile.',
    },
    signature: {
      label: 'Bank Passbook / Cancelled Cheque (JPG)',
      widthPx: 900,
      heightPx: 500,
      cmSize: 'Landscape clear scan',
      minKB: 100,
      maxKB: 500,
      format: 'JPG',
      notes: 'EPFO online PF claims (Form 19, 10C, 31) require a legible JPG/JPEG image of your Bank Passbook front page or Cancelled Cheque strictly between 100 KB and 500 KB.',
    },
    pdfNote: 'Form 15G (TDS exemption for PF withdrawal above ₹50,000 before 5 years) and Joint Declaration supporting proofs must be clean, unencrypted PDFs under 1 MB (300–500 KB uploads fastest).',
    ageDefaults: {
      minAge: 18,
      maxAge: 58,
      cutoffNote: 'EPS pension withdrawal/retirement rules depend on service years and age (58 years normal retirement).',
    },
    mistakes: [
      'Uploading a Bank Passbook or Cancelled Cheque smaller than 100 KB or larger than 500 KB — the EPFO claim portal rejects it instantly.',
      'Submitting a Cancelled Cheque without the member’s printed name (for unnamed cheques, EPFO requires a stamped bank passbook page instead).',
      'Uploading a PNG screenshot or blurry angled photo where IFSC code and Account Number cannot be read by the field officer.',
    ],
    dos: [
      'Resize your Bank Passbook front page or Cancelled Cheque to 100 KB–500 KB JPG with Fit Full mode so no edges are cropped.',
      'Confirm Account Number, IFSC code, Bank Branch, and your exact printed name are sharp and clearly legible.',
      'Keep your UAN profile photograph crisp in JPG format (3.5 × 4.5 cm, under 100 KB) on a plain light background.',
    ],
    donts: [
      'Do not upload a PDF into the Passbook/Cheque box — EPFO strictly requires JPG/JPEG for claim bank proof.',
      'Do not overwrite or edit your bank details digitally; altered images cause claim rejection.',
      'Do not use an outdated passbook showing an old IFSC code after bank mergers.',
    ],
    faqs: [
      {
        q: 'What is the cancelled cheque or bank passbook size limit on EPFO?',
        a: 'The EPFO Unified Member Portal strictly accepts JPG/JPEG images between 100 KB and 500 KB showing your printed name, account number, and IFSC code.',
      },
      {
        q: 'Why does EPFO reject my PF withdrawal claim for bank proof?',
        a: 'Common reasons include a file below 100 KB or over 500 KB, uploading a PDF/PNG instead of JPG, a blurry IFSC/account number, or uploading a blank cheque that does not display your printed name.',
      },
      {
        q: 'What is the UAN profile photo size for EPFO?',
        a: 'Use a clean passport-size colour JPG/JPEG photograph of 3.5 × 4.5 cm (276 × 354 px at 200 DPI), strictly under 100 KB.',
      },
    ],
  },
  {
    slug: 'ssc-gd',
    name: 'SSC GD Constable Photo & Signature Resizer',
    shortName: 'SSC GD Constable',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC — CAPFs, SSF & Assam Rifles)',
    summary:
      'Resize your SSC GD Constable passport photograph (20–50 KB JPG) and signature (10–20 KB JPG, 4×2 cm) cleanly for BSF, CISF, CRPF, SSB, ITBP, AR & SSF recruitment.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear colour passport photo against a plain white/light background, both ears visible, no cap or glasses. Note: recent SSC portals also use live webcam capture during form submission.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm (200 DPI)',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running-handwriting signature on plain white unruled paper in black or dark blue ink strictly between 10 KB and 20 KB. Never sign in ALL CAPS.',
    },
    pdfNote: 'Keep your Class 10 (Matriculation) certificate, Domicile/PRC, NCC, and Caste/EWS certificates handy as clear PDFs under 200 KB–300 KB for document verification.',
    ageDefaults: {
      minAge: 18,
      maxAge: 23,
      cutoffNote: 'General category age limit for SSC GD Constable is typically 18–23 years (OBC +3 yrs, SC/ST +5 yrs relaxation).',
    },
    mistakes: [
      'Uploading a signature written in CAPITAL LETTERS — SSC GD rejects block-letter signatures outright.',
      'Leaving wide empty white margins around the signature so it looks tiny and blurred inside 10–20 KB.',
      'Submitting a blurred, sideways, or dark-shadowed selfie photo with cap or tinted spectacles.',
    ],
    dos: [
      'Keep your signature strictly between 10 KB and 20 KB in genuine JPG format (4.0 × 2.0 cm @ 200 DPI).',
      'Use Auto-Trim and Clean White Background so black ink strokes stay dark and legible.',
      'Take your passport/live photo facing a bright window against a plain light wall with both ears visible.',
    ],
    donts: [
      'Do not wear caps, helmets, masks, or sunglasses in your SSC GD photo.',
      'Do not upload PNG screenshots renamed to .jpg into the signature box.',
      'Do not sign on lined notebook paper or with faint gel ink.',
    ],
    faqs: [
      {
        q: 'What is the SSC GD Constable signature size and dimension?',
        a: 'SSC GD requires a horizontal JPG/JPEG signature of 4.0 cm × 2.0 cm (about 315 × 158 px at 200 DPI) strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Do I still need to upload a photo file for SSC GD?',
        a: 'Recent SSC OTR portals (ssc.gov.in) capture a live photograph via webcam or the mySSC app. If your form or admit-card annexure asks for an uploaded photo, use 3.5 × 4.5 cm JPG between 20 KB and 50 KB.',
      },
      {
        q: 'What is the age limit for SSC GD Constable (General category)?',
        a: 'Typically 18 to 23 years as of the notification cutoff date, with +3 years relaxation for OBC and +5 years for SC/ST candidates.',
      },
    ],
  },
  {
    slug: 'ssc-mts',
    name: 'SSC MTS & Havaldar Photo & Signature Resizer',
    shortName: 'SSC MTS / Havaldar',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC — MTS & CBIC/CBN Havaldar)',
    summary:
      'Resize your SSC MTS (Non-Technical) and Havaldar signature (4.0×2.0 cm, 10–20 KB JPG) and passport photo (20–50 KB JPG) cleanly for ssc.gov.in.',
    popular: true,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Plain white or light background, front-facing, both ears visible. Recent SSC MTS cycles also use live webcam capture directly inside the portal or mySSC app.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm (200 DPI)',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running-handwriting signature on plain unruled white paper with black/dark blue ink strictly between 10 KB and 20 KB JPG.',
    },
    pdfNote: 'Keep your Class 10 Matriculation certificate, Caste/EWS/OBC-NCL certificate, and ID proof handy as clear PDFs under 200 KB–300 KB for document verification.',
    ageDefaults: {
      minAge: 18,
      maxAge: 25,
      cutoffNote: 'General limit is 18–25 years for MTS & CBN Havaldar (18–27 years for CBIC Havaldar and certain MTS posts), with OBC +3 yrs and SC/ST +5 yrs relaxation.',
    },
    mistakes: [
      'Uploading a miniature or blurred signature because wide blank paper margins were left around the ink.',
      'Signing in ALL CAPS (block letters), which SSC rejects during scrutiny.',
      'Exceeding the strict 20 KB ceiling or dropping below 10 KB on the SSC MTS signature box.',
    ],
    dos: [
      'Resize your signature to 4.0 × 2.0 cm (315 × 158 px @ 200 DPI) strictly between 10 KB and 20 KB JPG.',
      'Turn on Auto-Trim and Clean White Background so strokes look crisp and dark.',
      'Use natural daylight and a plain white wall if capturing a live webcam photo on ssc.gov.in.',
    ],
    donts: [
      'Do not wear caps, masks, or reflective glasses during your photo capture.',
      'Do not upload a PNG screenshot renamed to .jpg into the signature field.',
      'Do not sign on ruled notebook paper or with faint pencil/gel pen.',
    ],
    faqs: [
      {
        q: 'What is the exact SSC MTS & Havaldar signature size?',
        a: 'SSC MTS requires a horizontal JPG/JPEG signature of 4.0 cm × 2.0 cm (about 315 × 158 px at 200 DPI) strictly between 10 KB and 20 KB.',
      },
      {
        q: 'What is the SSC MTS photo upload requirement?',
        a: 'Recent SSC MTS forms on ssc.gov.in use live photo capture via webcam or the mySSC app. When an uploaded file is required, use a 3.5 × 4.5 cm JPG between 20 KB and 50 KB.',
      },
      {
        q: 'What is the age limit difference between SSC MTS and Havaldar?',
        a: 'Standard General limit is 18–25 years for MTS and CBN Havaldar, and 18–27 years for CBIC Havaldar (plus standard OBC/SC/ST/PwBD relaxations).',
      },
    ],
  },
  {
    slug: 'ssc-cpo',
    name: 'SSC CPO (SI in Delhi Police / CAPF) Photo & Signature',
    shortName: 'SSC CPO (SI)',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC — Delhi Police & CAPFs)',
    summary:
      'Resize your SSC CPO (Sub-Inspector in Delhi Police, BSF, CISF, CRPF, ITBP & SSB) signature (4.0×2.0 cm, 10–20 KB JPG) and passport photo (20–50 KB JPG) cleanly.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Plain white/light background, front-facing, both ears visible, no cap or glasses. Recent SSC CPO cycles capture a live photo via webcam or the mySSC app.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm (200 DPI)',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running-handwriting signature in black or dark blue ink on plain white unruled paper strictly between 10 KB and 20 KB JPG.',
    },
    pdfNote: 'Keep your Graduation marksheet, Caste/EWS certificate, and (for Delhi Police SI male candidates) a valid LMV Driving Licence handy as clear PDFs under 200–300 KB.',
    ageDefaults: {
      minAge: 20,
      maxAge: 25,
      cutoffNote: 'General category age limit for SSC CPO is 20–25 years (OBC +3 yrs, SC/ST +5 yrs relaxation).',
    },
    mistakes: [
      'Uploading a signature written in CAPITAL LETTERS — SSC CPO rejects block-letter signatures.',
      'Leaving wide blank margins around the signature so strokes look pixelated inside the 10–20 KB cap.',
      'Submitting a blurred, sideways, or dark-shadowed live photo or forgetting glasses glare checks.',
    ],
    dos: [
      'Keep your signature strictly between 10 KB and 20 KB in genuine JPG format (4.0 × 2.0 cm @ 200 DPI).',
      'Enable Auto-Trim and Clean White Background so the ink remains dark and sharp.',
      'Stand facing natural daylight against a plain white wall for the live photo check on ssc.gov.in.',
    ],
    donts: [
      'Do not wear caps, helmets, masks, or sunglasses during the photo capture.',
      'Do not upload PNG screenshots renamed to .jpg.',
      'Do not sign on lined notebook paper or with faint gel ink.',
    ],
    faqs: [
      {
        q: 'What is the SSC CPO signature size and dimension?',
        a: 'SSC CPO requires a horizontal JPG/JPEG signature of 4.0 cm × 2.0 cm (about 315 × 158 px at 200 DPI) strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Is an uploaded photo needed for SSC CPO on ssc.gov.in?',
        a: 'Recent SSC CPO forms capture a live photograph via webcam or the mySSC app. If an uploaded image is requested, use a 3.5 × 4.5 cm JPG between 20 KB and 50 KB.',
      },
      {
        q: 'What is the SSC CPO age limit and special Delhi Police SI requirement?',
        a: 'Standard General age limit is 20–25 years (with OBC +3 yrs, SC/ST +5 yrs). Male candidates applying for Delhi Police SI must also hold a valid LMV Driving Licence (motorcycle and car) by the PET/MST stage.',
      },
    ],
  },
  {
    slug: 'ssc-je',
    name: 'SSC JE (Junior Engineer) Photo & Signature Resizer',
    shortName: 'SSC JE',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC — Civil, Mechanical & Electrical)',
    summary:
      'Resize your SSC JE (Junior Engineer) signature (4.0×2.0 cm, 10–20 KB JPG) and passport photograph (20–50 KB JPG) cleanly for CPWD, BRO, MES, CWC & central engineering posts on ssc.gov.in.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Clear colour passport photo against a plain white/light background, both ears visible, no cap or glasses. Recent SSC JE cycles capture a live photo via webcam or the mySSC app.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm (200 DPI)',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running-handwriting signature in black or dark blue ink on plain unruled white paper strictly between 10 KB and 20 KB JPG.',
    },
    pdfNote: 'Keep your Engineering Degree / Diploma marksheets, provisional certificate, Caste/EWS certificate, and ID proof handy as clear PDFs under 200–300 KB for document verification.',
    ageDefaults: {
      minAge: 18,
      maxAge: 32,
      cutoffNote: 'General upper limit is up to 30 years for most posts (CWC, BRO, MES, etc.) and up to 32 years for CPWD posts, with OBC +3 yrs and SC/ST +5 yrs relaxation.',
    },
    mistakes: [
      'Uploading a signature written in CAPITAL LETTERS — SSC JE rejects block-letter signatures.',
      'Leaving wide blank paper margins around the signature so it turns blurry inside 10–20 KB.',
      'Taking the SSC JE live photo with spectacles glare, cap, or poor backlighting.',
    ],
    dos: [
      'Resize your signature strictly between 10 KB and 20 KB in genuine JPG format (4.0 × 2.0 cm @ 200 DPI).',
      'Use Auto-Trim and Clean White Background so thin ink strokes stay crisp and legible.',
      'Check your department-specific age limit (30 vs 32 years for General category) before locking your OTR form.',
    ],
    donts: [
      'Do not upload PNG screenshots renamed to .jpg into the signature field.',
      'Do not sign on ruled notebook paper or with faint gel ink.',
      'Do not wear masks, caps, or sunglasses during the photo capture.',
    ],
    faqs: [
      {
        q: 'What is the SSC JE signature size and pixel dimension?',
        a: 'SSC JE requires a horizontal JPG/JPEG signature of 4.0 cm × 2.0 cm (about 315 × 158 px at 200 DPI) strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Do I need to upload a photo file for SSC JE on ssc.gov.in?',
        a: 'Recent SSC JE applications capture a live photograph through the portal webcam or the mySSC app. When an uploaded image is asked for, use a 3.5 × 4.5 cm JPG between 20 KB and 50 KB.',
      },
      {
        q: 'What is the SSC JE upper age limit for Civil, Mechanical and Electrical?',
        a: 'General candidates can apply up to 30 years for most departments (MES, BRO, CWC, etc.) and up to 32 years for CPWD posts, with standard OBC (+3 yrs), SC/ST (+5 yrs), and PwBD relaxations.',
      },
    ],
  },
  {
    slug: 'ssc-stenographer',
    name: 'SSC Stenographer Grade C & D Photo & Signature Resizer',
    shortName: 'SSC Stenographer',
    category: 'National',
    conductingBody: 'Staff Selection Commission (SSC — Grade C & Grade D)',
    summary:
      'Resize your SSC Stenographer (Grade C & D) signature (4.0×2.0 cm, 10–20 KB JPG) and passport photo (20–50 KB JPG) cleanly for ssc.gov.in.',
    popular: false,
    photo: {
      label: 'Passport Photograph',
      widthPx: 276,
      heightPx: 354,
      cmSize: '3.5 cm × 4.5 cm (200 DPI)',
      minKB: 20,
      maxKB: 50,
      format: 'JPG',
      notes: 'Plain white/light background, front-facing, both ears visible, no cap or dark glasses. Recent SSC Stenographer forms on ssc.gov.in use live webcam capture or the mySSC app.',
    },
    signature: {
      label: 'Signature',
      widthPx: 315,
      heightPx: 158,
      cmSize: '4.0 cm × 2.0 cm (200 DPI)',
      minKB: 10,
      maxKB: 20,
      format: 'JPG',
      notes: 'Running-handwriting signature in black or dark blue ink on plain unruled white paper strictly between 10 KB and 20 KB JPG.',
    },
    pdfNote: 'Keep your Class 12 passing certificate, Caste/EWS/OBC-NCL certificate, and ID proof ready as clear PDFs under 200–300 KB for document verification.',
    ageDefaults: {
      minAge: 18,
      maxAge: 30,
      cutoffNote: 'General category age limit is 18–27 years for Grade D and 18–30 years for Grade C (OBC +3 yrs, SC/ST +5 yrs relaxation).',
    },
    mistakes: [
      'Uploading a signature written in CAPITAL LETTERS — SSC rejects block-letter signatures.',
      'Leaving wide empty white borders around the signature so it looks tiny and blurred inside 10–20 KB.',
      'Taking the live SSC photo in dim light, with spectacles glare, or against a patterned wall.',
    ],
    dos: [
      'Resize your signature strictly between 10 KB and 20 KB in genuine JPG format (4.0 × 2.0 cm @ 200 DPI).',
      'Use Auto-Trim and Clean White Background so thin ink strokes remain dark and sharp.',
      'Stand facing natural window daylight against a plain white wall for the live photo capture on ssc.gov.in.',
    ],
    donts: [
      'Do not upload PNG screenshots renamed to .jpg into the signature box.',
      'Do not wear caps, helmets, masks, or sunglasses during the photo capture.',
      'Do not sign on ruled notebook paper or with faint gel ink.',
    ],
    faqs: [
      {
        q: 'What is the SSC Stenographer signature size and dimension?',
        a: 'SSC Stenographer requires a horizontal JPG/JPEG signature of 4.0 cm × 2.0 cm (about 315 × 158 px at 200 DPI) strictly between 10 KB and 20 KB.',
      },
      {
        q: 'Is an uploaded photo needed for SSC Stenographer on ssc.gov.in?',
        a: 'Recent SSC Stenographer cycles capture a live photograph via webcam or the mySSC app. If an uploaded image is requested, use a 3.5 × 4.5 cm JPG between 20 KB and 50 KB.',
      },
      {
        q: 'What is the age limit for SSC Stenographer Grade C vs Grade D?',
        a: 'Standard General age limit is 18–30 years for Grade C and 18–27 years for Grade D, with OBC (+3 yrs), SC/ST (+5 yrs), and PwBD relaxations.',
      },
    ],
  },
];

export function getExamBySlug(slug: string): ExamPreset | undefined {
  return EXAMS.find((e) => e.slug === slug);
}

export const CATEGORIES = ['All', 'Govt ID', 'National', 'Banking', 'Railways', 'Entrance', 'State PSC', 'Teaching'] as const;
