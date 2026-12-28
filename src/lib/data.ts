export type RoofingService = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
};

export const roofingServices: RoofingService[] = [
  {
    id: "roof-replacement",
    index: "01",
    title: "Roof Replacement",
    subtitle: "Full tear-off & architectural re-roofing",
    description:
      "Complete system replacement designed for long-term weather protection, balanced ridge ventilation, and clean fascia/flashing lines.",
    deliverables: [
      "Full underlayment & ice/water shield specification",
      "Custom metal flashing around chimneys, skylights & valleys",
      "Landscape protection, magnetic sweep & debris haul-away",
    ],
  },
  {
    id: "roof-repair",
    index: "02",
    title: "Precision Roof Repair",
    subtitle: "Leak isolation & flashing restoration",
    description:
      "Targeted repairs that address the underlying entry point—lifted fasteners, failed pipe boots, valley seams, or wind-displaced shingles.",
    deliverables: [
      "Photo-documented leak source assessment",
      "Matching material repairs where stock allows",
      "Written note if broader wear suggests planning ahead",
    ],
  },
  {
    id: "inspections",
    index: "03",
    title: "Roof Inspections",
    subtitle: "Pre-purchase & annual condition reports",
    description:
      "Calm, jargon-free visual assessments for homeowners, property managers, and buyers evaluating a roof's remaining service life.",
    deliverables: [
      "Exterior surface, ridge, gutter & flashing review",
      "Attic ventilation & moisture observation checklist",
      "Prioritized maintenance timeline (Now / Next 2 yrs / Future)",
    ],
  },
  {
    id: "storm-damage",
    index: "04",
    title: "Storm Damage Response",
    subtitle: "Wind, hail & documentation support",
    description:
      "Temporary weatherproofing guidance and structured condition documentation so property owners can navigate next steps clearly.",
    deliverables: [
      "Wind-lift, hail impact & fallen-debris check",
      "Organized photo report suitable for review",
      "Repair vs. replacement scope breakdown",
    ],
  },
];

export type MaterialOption = {
  name: string;
  profile: string;
  idealFor: string;
  serviceHorizon: string;
  maintenance: string;
};

export const materialOptions: MaterialOption[] = [
  {
    name: "Natural Slate",
    profile: "Split mineral stone, crisp shadow lines",
    idealFor: "Heritage homes & architectural estates",
    serviceHorizon: "Long-term (multi-decade)",
    maintenance: "Periodic fastener & flashing checks",
  },
  {
    name: "Standing Seam Metal",
    profile: "Concealed-fastener matte steel or zinc",
    idealFor: "Modern gables, coastal & snow zones",
    serviceHorizon: "Long-term (high wind resistance)",
    maintenance: "Low; occasional seam & debris sweep",
  },
  {
    name: "Architectural Shingle",
    profile: "Dimensional laminated composite",
    idealFor: "Everyday residential replacements",
    serviceHorizon: "Balanced cost-to-lifespan",
    maintenance: "Low-to-moderate seasonal checkups",
  },
  {
    name: "Treated Cedar Shake",
    profile: "Warm textured organic timber",
    idealFor: "Coastal & traditional craftsman designs",
    serviceHorizon: "Climate-dependent",
    maintenance: "Higher; airflow & moss control",
  },
];

export type RoofingProject = {
  id: string;
  code: string;
  title: string;
  locationLabel: string;
  category: "Residential" | "Commercial";
  material: "Slate" | "Standing Seam" | "Architectural Shingle";
  tone: string;
  summary: string;
  scope: string;
};

export const roofingProjects: RoofingProject[] = [
  {
    id: "headland-gable",
    code: "PRJ-01",
    title: "Headland Gable Residence",
    locationLabel: "Coastal Concept Study",
    category: "Residential",
    material: "Slate",
    tone: "linear-gradient(145deg, #273642 0%, #435766 52%, #19242d 100%)",
    summary:
      "Full mineral slate re-roof concept pairing low-glare storm grey tiles with bronze half-round gutters.",
    scope: "Tear-off · Ice/water membrane · Custom copper/bronze valleys",
  },
  {
    id: "marsh-pavilion",
    code: "PRJ-02",
    title: "Marsh Street Pavilion",
    locationLabel: "Light-Commercial Study",
    category: "Commercial",
    material: "Standing Seam",
    tone: "linear-gradient(145deg, #1b2832 0%, #374b58 55%, #121c23 100%)",
    summary:
      "Matte charcoal standing seam envelope concept engineered for clean architectural eaves and solar-ready rails.",
    scope: "Concealed clips · Continuous ridge vent · Perimeter fascia",
  },
  {
    id: "alderbrook-farmhouse",
    code: "PRJ-03",
    title: "Alderbrook Farmhouse",
    locationLabel: "Residential Renewal Study",
    category: "Residential",
    material: "Architectural Shingle",
    tone: "linear-gradient(145deg, #3c3a35 0%, #655d52 54%, #262521 100%)",
    summary:
      "Weathered taupe architectural shingle concept restoring clean dormer flashing and balanced attic intake.",
    scope: "Decking inspection · Step flashing · Ridge ventilation upgrade",
  },
  {
    id: "north-harbor-lofts",
    code: "PRJ-04",
    title: "North Harbor Lofts",
    locationLabel: "Multi-Unit Commercial Study",
    category: "Commercial",
    material: "Standing Seam",
    tone: "linear-gradient(145deg, #222e36 0%, #5b7180 56%, #182128 100%)",
    summary:
      "Mixed-pitch commercial facade concept balancing acoustic dampening with crisp drip-edge detailing.",
    scope: "Acoustic underlayment · Parapet caps · Drainage review",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Visual Inspection",
    description:
      "Exterior surface, flashing, ridge, gutter, and accessible attic review with clear photo notes.",
  },
  {
    step: "02",
    title: "Material Specification",
    description:
      "Compare realistic options side-by-side—weight, finish tone, ventilation needs, and maintenance profile.",
  },
  {
    step: "03",
    title: "Written Proposal",
    description:
      "Itemized scope detailing underlayment, flashing upgrades, disposal, and schedule expectations.",
  },
  {
    step: "04",
    title: "Protected Installation",
    description:
      "Daily site cleanup, shrubbery protection, disciplined staging, and weather-checked scheduling.",
  },
  {
    step: "05",
    title: "Final Walkthrough",
    description:
      "Post-install inspection, magnetic nail sweep, and documented handover notes for future maintenance.",
  },
];
