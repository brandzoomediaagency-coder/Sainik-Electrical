// Centralized business configuration for ARK SOLAR AND ELECTRICALS.
// Every page/component should read from this file instead of hardcoding
// business facts, so contact details stay consistent site-wide.

export interface Branch {
  id: string;
  label: string;
  kind: 'registered-office' | 'branch';
  addressLines: string[];
  full: string;
  city: string;
  state: string;
  postalCode: string;
  phone?: string;
  phoneDisplay?: string;
  mapsSearchUrl: string;
}

export interface Service {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  whatsappMessage: string;
  href?: string;
}

export interface SolarBrand {
  name: string;
  note: string;
}

export interface Discom {
  name: string;
  fullName: string;
  states: string;
}

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
  category: string;
  cescSpecific?: boolean;
}

export interface BusinessConfig {
  name: string;
  legalName: string;
  shortName: string;
  tagline: string;
  category: string;
  owner: string;
  establishedYear: number;
  domain: string;

  phones: {
    primary: string;
    primaryDisplay: string;
  };

  whatsapp: {
    number: string;
    displayNumber: string;
    defaultMessage: string;
    onGridMessage: string;
    offGridMessage: string;
    hybridMessage: string;
    netMeteringMessage: string;
    generalEnquiryMessage: string;
  };

  email: {
    primary: string;
  };

  branches: Branch[];

  socials: {
    facebook: string;
    instagram: string;
  };

  solarBrands: SolarBrand[];
  discoms: Discom[];

  services: Service[];

  whyChooseUs: {
    title: string;
    description: string;
    icon: string;
  }[];

  processSteps: {
    step: string;
    title: string;
    desc: string;
  }[];

  gallery: GalleryItem[];

  faqs: Faq[];

  netMetering: {
    formulaNote: string;
    regulationNote: string;
  };
}

export const businessConfig: BusinessConfig = {
  name: 'ARK SOLAR AND ELECTRICALS',
  legalName: 'ARK Solar and Electricals',
  shortName: 'ARK Solar',
  tagline: 'Power Your Future with Smarter Solar Energy',
  category: 'Solar Energy Solutions, Solar Rooftop Systems & Electrical Services',
  owner: 'Amit Kumar Singh',
  establishedYear: 2024,
  domain: 'https://arksolarandelectricals.com',

  phones: {
    primary: '+918090650626',
    primaryDisplay: '+91 80906 50626',
  },

  whatsapp: {
    number: '918090650626',
    displayNumber: '+91 80906 50626',
    defaultMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I visited your website and would like to know more about your solar and electrical solutions.',
    onGridMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I am interested in an On-Grid Solar System. Please share more details and a suitable proposal.',
    offGridMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I am interested in an Off-Grid Solar System. Please share more details and a suitable proposal.',
    hybridMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I am interested in a Hybrid Solar System. Please share more details and a suitable proposal.',
    netMeteringMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I would like assistance understanding Net Metering / Net Billing and the documentation required for my rooftop solar connection.',
    generalEnquiryMessage:
      'Hello ARK SOLAR AND ELECTRICALS, I am interested in your solar solutions. Please contact me with more details.',
  },

  email: {
    primary: 'sales@arksolarandelectricals.com',
  },

  branches: [
    {
      id: 'registered-office',
      label: 'Registered Office — Kolkata, West Bengal',
      kind: 'registered-office',
      addressLines: [
        'Keya Apartment, Santoshpur Govt Colony',
        'Block-C, Maheshtala',
        'Kolkata – 700142, West Bengal, India',
      ],
      full: 'Keya Apartment, Santoshpur Govt Colony, Block-C, Maheshtala, Kolkata – 700142, West Bengal, India',
      city: 'Maheshtala, Kolkata',
      state: 'West Bengal',
      postalCode: '700142',
      mapsSearchUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Keya Apartment, Santoshpur Govt Colony, Block-C, Maheshtala, Kolkata 700142'),
    },
    {
      id: 'branch-up',
      label: 'Branch Office — Mau, Uttar Pradesh',
      kind: 'branch',
      addressLines: ['Chandrbhanpur, Mau', 'Uttar Pradesh – 275101, India'],
      full: 'Chandrbhanpur, Mau, Uttar Pradesh – 275101, India',
      city: 'Mau',
      state: 'Uttar Pradesh',
      postalCode: '275101',
      phone: '+918240010626',
      phoneDisplay: '+91 82400 10626',
      mapsSearchUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Chandrbhanpur, Mau, Uttar Pradesh 275101'),
    },
    {
      id: 'branch-bihar',
      label: 'Branch Office — Siwan, Bihar',
      kind: 'branch',
      addressLines: ['Andar Road, Near Raja Singh College', 'Siwan – 841226, Bihar, India'],
      full: 'Andar Road, Near Raja Singh College, Siwan – 841226, Bihar, India',
      city: 'Siwan',
      state: 'Bihar',
      postalCode: '841226',
      phone: '+919883133337',
      phoneDisplay: '+91 98831 33337',
      mapsSearchUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Andar Road, Near Raja Singh College, Siwan 841226 Bihar'),
    },
  ],

  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61567551299709',
    instagram: 'https://www.instagram.com/ark_solar_electric/',
  },

  solarBrands: [
    { name: 'Waaree Solar', note: 'Solar modules' },
    { name: 'Vikram Solar', note: 'Solar modules (brand spelling to be reconfirmed with client)' },
    { name: 'Tata Power Solar', note: 'Solar modules & systems' },
    { name: 'Adani Solar', note: 'Solar modules' },
  ],

  discoms: [
    { name: 'CESC', fullName: 'Calcutta Electric Supply Corporation', states: 'West Bengal (Kolkata)' },
    { name: 'WBSEDCL', fullName: 'West Bengal State Electricity Distribution Company Limited', states: 'West Bengal' },
    { name: 'NBPDCL', fullName: 'North Bihar Power Distribution Company Limited', states: 'Bihar' },
    { name: 'PUVVNL', fullName: 'Purvanchal Vidyut Vitran Nigam Limited', states: 'Eastern Uttar Pradesh' },
  ],

  services: [
    {
      id: 'on-grid-solar',
      title: 'On-Grid Solar Systems',
      badge: 'Net Metering Ready',
      shortDesc:
        'Grid-connected solar systems that reduce your electricity bill and can export surplus power to the grid under net metering.',
      fullDesc:
        'An on-grid (grid-tied) solar system is connected directly to the utility grid without battery storage. Power generated during the day first meets your load, and any surplus is exported to the grid, subject to your DISCOM’s net metering, net billing or gross metering rules. It is typically the most cost-effective option for homes and businesses with a reliable grid supply.',
      features: [
        'Grid-synchronized inverter and solar modules',
        'Net metering / net billing / gross metering documentation support',
        'Suited to homes, shops, offices and industrial sheds with stable grid supply',
        'No battery storage required, which keeps upfront cost lower',
      ],
      image: '/images/gallery/rooftop-solar-installation-02.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I am interested in an On-Grid Solar System. Please share more details and a suitable proposal.',
      href: '/solar-solutions/on-grid',
    },
    {
      id: 'off-grid-solar',
      title: 'Off-Grid Solar Systems',
      badge: 'Independent Power',
      shortDesc:
        'Standalone solar systems with battery backup for locations with an unreliable grid or no grid connection at all.',
      fullDesc:
        'An off-grid solar system operates independently of the utility grid. Solar panels charge a battery bank through a charge controller/inverter, and your appliances draw power from the batteries. This is suited to remote sites, farms and locations with frequent or prolonged power cuts where grid export is not relevant.',
      features: [
        'Solar panels with battery bank and off-grid inverter/charge controller',
        'Does not depend on grid availability or DISCOM net metering approval',
        'Suited to remote locations, farms and backup-critical loads',
        'Battery sizing based on your actual daily load requirement',
      ],
      image: '/images/gallery/solar-panel-mounting-structure.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I am interested in an Off-Grid Solar System. Please share more details and a suitable proposal.',
      href: '/solar-solutions/off-grid',
    },
    {
      id: 'hybrid-solar',
      title: 'Hybrid Solar Systems',
      badge: 'Grid + Battery',
      shortDesc:
        'Combines grid connectivity with battery backup, so you can save through net metering and still have power during outages.',
      fullDesc:
        'A hybrid solar system connects to the grid while also charging a battery bank, giving you the savings benefit of grid export along with backup power during outages. It is a good fit for homes and businesses that want both bill savings and uninterrupted power.',
      features: [
        'Hybrid inverter that manages solar, battery and grid supply together',
        'Backup power during outages while still allowing grid interaction where permitted',
        'Battery capacity configured around your essential backup load',
        'Suited to homes, clinics, offices and shops that cannot tolerate outages',
      ],
      image: '/images/gallery/rooftop-solar-installation-03.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I am interested in a Hybrid Solar System. Please share more details and a suitable proposal.',
      href: '/solar-solutions/hybrid',
    },
    {
      id: 'rooftop-installation',
      title: 'Solar Rooftop Installation',
      badge: 'End-to-End',
      shortDesc:
        'Complete rooftop solar installation covering mounting structure, wiring, protection equipment and commissioning.',
      fullDesc:
        'From site assessment to mounting structure fabrication, module installation, DC/AC wiring, protection devices (ACDB/DCDB, SPDs) and commissioning, ARK Solar and Electricals handles rooftop solar installation for residential, commercial and industrial properties.',
      features: [
        'Site and rooftop assessment',
        'Mounting structure and module installation',
        'ACDB/DCDB, protection devices and inverter commissioning',
        'Support with net metering paperwork where applicable',
      ],
      image: '/images/gallery/rooftop-solar-installation-01.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I am interested in Solar Rooftop Installation. Please share more details and a suitable proposal.',
    },
    {
      id: 'solar-electrical-equipment',
      title: 'Solar & Electrical Equipment Supply',
      badge: 'Panels, Inverters & More',
      shortDesc:
        'Supply of solar panels, solar inverters and supporting electrical equipment from recognized brands.',
      fullDesc:
        'ARK Solar and Electricals supplies solar panels, solar inverters and associated electrical equipment, working with established brands in the solar industry to equip your installation.',
      features: [
        'Solar panels and solar inverters',
        'Combiner boxes, distribution boxes and protection equipment',
        'Equipment sourced from recognized solar brands',
        'Guidance on selecting equipment suited to your system size',
      ],
      image: '/images/gallery/solar-electrical-distribution-setup.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I would like to enquire about solar panels, inverters and electrical equipment.',
    },
    {
      id: 'net-metering-assistance',
      title: 'Net Metering & Documentation Assistance',
      badge: 'Paperwork Support',
      shortDesc:
        'Guidance through the net metering, net billing or gross metering application process with your DISCOM.',
      fullDesc:
        'Connecting a rooftop solar system to the grid involves an application process with your DISCOM, including choosing a metering category, submitting documents, and plant commissioning certificates. ARK Solar and Electricals guides customers through this process.',
      features: [
        'Explaining net metering, net billing and gross metering options',
        'Guidance on documents typically required by DISCOMs',
        'Support understanding application fees and procedures',
        'Coordination support for plant inspection and commissioning formalities',
      ],
      image: '/images/gallery/rooftop-solar-installation-02.jpg',
      whatsappMessage:
        'Hello ARK SOLAR AND ELECTRICALS, I would like assistance understanding Net Metering / Net Billing and the documentation required for my rooftop solar connection.',
      href: '/net-metering',
    },
  ],

  whyChooseUs: [
    {
      title: 'Focused Solar & Electrical Expertise',
      description:
        'ARK Solar and Electricals works exclusively on solar energy solutions and supporting electrical services, rather than treating solar as a side offering.',
      icon: 'Sun',
    },
    {
      title: 'Multiple Service Locations',
      description:
        'With a registered office in Kolkata and branch offices in Mau (Uttar Pradesh) and Siwan (Bihar), the team supports customers across multiple states.',
      icon: 'MapPin',
    },
    {
      title: 'Recognized Solar Brands',
      description:
        'Equipment sourced from established solar brands including Waaree, Vikram Solar, Tata Power Solar and Adani Solar.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Net Metering Documentation Support',
      description:
        'Guidance through the net metering / net billing / gross metering application process, including the documentation typically required by DISCOMs.',
      icon: 'FileCheck',
    },
    {
      title: 'Authentic Installation Experience',
      description:
        'Our project photography reflects real rooftop solar installations carried out by our team, not stock photography.',
      icon: 'Camera',
    },
    {
      title: 'Direct Owner-Led Communication',
      description:
        'Speak directly with the ARK Solar and Electricals team over call or WhatsApp for a consultation suited to your requirement.',
      icon: 'MessageCircle',
    },
  ],

  processSteps: [
    { step: '01', title: 'Submit Your Enquiry', desc: 'Reach out by phone, WhatsApp or the website enquiry form with your electricity requirement.' },
    { step: '02', title: 'Discuss Your Requirement', desc: 'Our team discusses your electricity consumption, property type and budget to understand what you need.' },
    { step: '03', title: 'Site Assessment (Where Applicable)', desc: 'For rooftop installations, a site/roof assessment may be arranged to confirm feasibility and system sizing.' },
    { step: '04', title: 'Proposal', desc: 'You receive a proposal suited to your requirement, covering system type, equipment and scope of work.' },
    { step: '05', title: 'Approvals & Documentation', desc: 'Where grid connectivity is involved, we guide you through the relevant DISCOM documentation and approvals.' },
    { step: '06', title: 'Installation & Commissioning', desc: 'Our team carries out installation and commissioning of the agreed system.' },
  ],

  gallery: [
    {
      title: 'Rooftop Solar Installation',
      category: 'Rooftop Solar Installations',
      image: '/images/gallery/rooftop-solar-installation-01.jpg',
      description: 'Rooftop solar module array installed on a residential building.',
    },
    {
      title: 'Solar Panels with Inverter Setup',
      category: 'Solar Inverter Installations',
      image: '/images/gallery/rooftop-solar-installation-02.jpg',
      description: 'Rooftop solar panels with a wall-mounted solar inverter installed below.',
    },
    {
      title: 'Solar Rooftop Array',
      category: 'Rooftop Solar Installations',
      image: '/images/gallery/rooftop-solar-installation-03.jpg',
      description: 'Solar panels installed on a sloped metal roof.',
    },
    {
      title: 'Elevated Mounting Structure',
      category: 'Solar Mounting Structures',
      image: '/images/gallery/solar-panel-mounting-structure.jpg',
      description: 'Solar panels on an elevated rooftop mounting structure.',
    },
    {
      title: 'Solar & Electrical Distribution Setup',
      category: 'Electrical Infrastructure',
      image: '/images/gallery/solar-electrical-distribution-setup.jpg',
      description: 'Solar DCDB combiner boxes, inverter and electricity meters installed as part of a solar connection.',
    },
  ],

  faqs: [
    {
      question: 'What is Net Metering, Net Billing and Gross Metering?',
      answer:
        'Net Metering: consumers are billed for net electricity usage after adjusting the electricity consumed against the electricity their rooftop solar system injects into the grid, billed at the applicable retail tariff. Net Billing: the electricity consumed from the grid is billed at the applicable retail tariff, while electricity exported to the grid is separately compensated at a feed-in tariff, with both reflected on the same bill. Gross Metering: the entire solar generation is exported to the grid and compensated at the feed-in tariff, while electricity consumed from the grid is separately charged at the applicable retail tariff.',
      category: 'Net Metering & Billing',
    },
    {
      question: 'Who is eligible to apply under the PM Surya Ghar: Muft Bijli Yojana?',
      answer:
        'Only residential consumers, or Resident Welfare Associations (RWAs) / Group Housing Societies, are eligible to apply through the PM Surya Ghar portal. Other consumer categories are not permitted to apply through this portal.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'What documents are required to apply for the PM Surya Ghar scheme?',
      answer:
        'Only bank-related documents are mandatory, such as a cancelled cheque or a copy of the bank passbook. The name on the bank account must match the name on the DISCOM electricity bill; if there is a mismatch, the bank or DISCOM record must be updated. Uploading the electricity bill itself is optional.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'Can a consumer apply for solar capacity beyond their sanctioned load?',
      answer:
        'Yes. Where the agreement load is less than the proposed solar plant capacity, the consumer must separately apply for load augmentation to at least match the solar plant capacity, following the usual DISCOM procedure and associated charges. For CESC specifically: for solar capacity up to 10 kW, the sanctioned load is automatically enhanced by CESC at no cost, with no separate application needed; beyond 10 kW, an application for enhancement of contract demand must be submitted on the CESC website along with applicable charges.',
      category: 'PM Surya Ghar Scheme',
      cescSpecific: true,
    },
    {
      question: 'Can a consumer change their selected vendor after choosing one?',
      answer: 'Yes, the selected vendor can be changed before uploading the Vendor-Consumer Work Agreement on the national portal.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'What is the ‘Give-Up Subsidy’ option?',
      answer: 'This is a voluntary option allowing financially well-off consumers to opt out of receiving the subsidy under the PM Surya Ghar scheme.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'Can the ‘Give-Up Subsidy’ decision be revoked?',
      answer: 'Yes, this decision can be revoked at any time before the subsidy is disbursed.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'Can the proposed solar plant capacity be modified after submitting the application?',
      answer:
        'Yes, the proposed capacity can be modified before submitting installation details — on the National Portal for PM Surya Ghar applications, and on the CESC website for applications received there.',
      category: 'PM Surya Ghar Scheme',
    },
    {
      question: 'What is the eligibility for Net Metering? (CESC)',
      answer: 'Per CESC’s published rules, consumers with a solar capacity between 1 kW and 500 kW, or up to their contract demand/agreement load, whichever is lower, are eligible for Net Metering.',
      category: 'Metering Eligibility (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What is the eligibility for Net Billing? (CESC)',
      answer: 'Per CESC’s published rules, Net Billing is available to consumers with a solar capacity of 1 kW or more, up to their contract demand/agreement load.',
      category: 'Metering Eligibility (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What is the eligibility for Gross Metering? (CESC)',
      answer: 'Per CESC’s published rules, Gross Metering applies to consumers with a solar capacity of 1 kW or more, up to the contract demand/agreement load.',
      category: 'Metering Eligibility (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What is the application fee for rooftop solar installation? (CESC)',
      answer:
        'Per CESC’s published fee schedule, a non-refundable application fee applies: ₹1,000 + GST for LV & MV connections, and ₹5,000 + GST for HV & EHV connections.',
      category: 'Metering Eligibility (CESC)',
      cescSpecific: true,
    },
    {
      question: 'How many meters are required for different metering arrangements? (CESC)',
      answer:
        'Net Metering requires 1 tariff meter and 1 generation meter per inverter. Net Billing requires 1 tariff meter and 1 generation meter per inverter. Gross Metering requires 1 tariff meter, 1 generation meter and 1 check meter per inverter.',
      category: 'Metering Eligibility (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What is the application procedure? (CESC)',
      answer:
        'The detailed procedure is published under the ‘Roof-top Solar Sources’ menu on the CESC website: cesc.co.in/roofTopSolarAnnexures',
      category: 'Application Process (CESC)',
      cescSpecific: true,
    },
    {
      question: 'Which documents must be uploaded on the CESC website?',
      answer:
        'At application (Step 1): Agreement with the vendor and plant Single Line Diagram (SLD) showing all appurtenances including stage-wise electrical protection, and the prosumer’s PAN card. At Step 3: Work Completion Report & Certificate from the Original Equipment Manufacturer, a self-certificate / CEI approval of the installation, and proof/certificate of project funding. At Step 5: a Certificate of Fitness after plant installation, issued by a Licensed Electrical Contractor listed on the CESC portal.',
      category: 'Application Process (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What if the electricity meter is not in the applicant’s name?',
      answer:
        'Only registered consumers can apply. If the connection is not in your name, a name change request must first be initiated through the Online Name Change section in the CESC Customer Zone or mobile app (or at the nearest Regional Office), including payment of a security deposit before the change takes effect.',
      category: 'Application Process (CESC)',
      cescSpecific: true,
    },
    {
      question: 'Can a consumer with a disconnected supply line apply for solar grid connectivity?',
      answer: 'No. Per CESC’s rules, only live (connected) consumers are eligible for grid connectivity of a rooftop solar PV system.',
      category: 'Application Process (CESC)',
      cescSpecific: true,
    },
    {
      question: 'What is Billing Category Switchover?',
      answer:
        'Once a prosumer is assigned a billing category — Net Metering, Net Billing or Gross Metering — they may apply to switch to another category once in a financial year, subject to recovery of applicable charges. For CESC, this is done through the ‘Apply for Billing Category Switchover’ option under ‘Roof-top Solar Sources’ on cesc.co.in.',
      category: 'Application Process (CESC)',
      cescSpecific: true,
    },
  ],

  netMetering: {
    formulaNote:
      'Formula and illustration as supplied for the West Bengal Electricity Regulatory Commission (Grid Interactive Rooftop Solar Photovoltaic System for Prosumers) Regulations, 2025.',
    regulationNote:
      'This is an educational illustration based on the supplied regulatory formula. Actual billing depends on your DISCOM’s applicable rules, tariff structure and your electricity bill. Please confirm current rules with your DISCOM before relying on this for a financial decision.',
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const phone = businessConfig.whatsapp.number;
  const message = encodeURIComponent(customMessage || businessConfig.whatsapp.defaultMessage);
  return `https://wa.me/${phone}?text=${message}`;
}

export function getPhoneCallUrl(phone?: string): string {
  return `tel:${phone || businessConfig.phones.primary}`;
}
