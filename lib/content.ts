import type { StaticImageData } from "next/image";
import foodWaste from "@/assets/food-waste.webp";
import biogas from "@/assets/biogas.webp";
import compost from "@/assets/compost.webp";
import growbox from "@/assets/growbox.webp";
import hydroponic from "@/assets/hydroponic.webp";
import solar from "@/assets/solar.webp";
import water from "@/assets/water.webp";
import campus from "@/assets/campus.webp";
import zero from "@/assets/zero.webp";

export const milestones = [
  { when: "One school", what: "Proposed VNS pilot" },
  { when: "2030", what: "Green schools across Bengaluru" },
  { when: "2035", what: "A nationwide movement" },
  { when: "2047", what: "Three trees per citizen" },
];

export type Feature = {
  id: string;
  title: string;
  image: StaticImageData;
  alt: string;
  intro: string;
  students: string;
  adults: string;
  measure: string;
};

export const features: Feature[] = [
  {
    id: "food-waste",
    title: "Measure and reduce food waste",
    image: foodWaste,
    alt: "A steel bucket of kitchen scraps on a weighing scale while someone writes in a notebook",
    intro:
      "Everything starts at lunch. Take only what you will eat, then put what is left in the right bin. Weighing the bins each day shows the school how much it wastes, and whether that is going down.",
    students: "Finish their lunch, empty unavoidable leftovers into the right bin, and chart the class totals with a teacher.",
    adults: "A caretaker weighs, records and collects the waste once a day, and keeps the area clean.",
    measure: "Grams of food waste per student each school day",
  },
  {
    id: "biogas",
    title: "Biogas and energy recovery",
    image: biogas,
    alt: "A dark green biogas dome behind a low fence with banana plants around it",
    intro:
      "At first, sorted leftovers go to an authorised biogas operator. If a school has enough steady waste, a small professionally installed digester can follow, in a zone for adults only. As they break down they release biogas, which can fuel a stove in the school kitchen. If there is enough gas, a suitable generator could help light common areas.",
    students: "Learn how it works from outside the fence and chart how much gas is used.",
    adults: "Trained staff run the unit in a locked service corner. Students do not handle it.",
    measure: "Hours of cooking or units of energy supplied",
  },
  {
    id: "compost",
    title: "Compost and soil health",
    image: compost,
    alt: "Two hands lifting dark, crumbly compost from a wooden bay",
    intro:
      "Dry leaves are not rubbish. Layered and turned, they become compost. Material from the digester is treated and cured before it goes anywhere near a garden bed. Only mature, safe compost is used.",
    students: "Collect leaves, check moisture and temperature, and feed finished compost to the beds.",
    adults: "Teachers and gardeners decide when a batch is mature enough to use.",
    measure: "Kilograms of compost made and used",
  },
  {
    id: "growboxes",
    title: "Solar GrowBoxes",
    image: growbox,
    alt: "A row of glass-fronted growing cabinets with solar panels on top along a school wall",
    intro:
      "Compound walls and playground edges are often empty. GrowBoxes are planting cabinets with a small solar roof that fit along them, so the school grows vegetables without giving up any space to play.",
    students: "Sow, tend and harvest leafy greens, and compare how each box performs.",
    adults: "Staff check the electrics and keep paths, gates and emergency routes clear.",
    measure: "Kilograms harvested per box",
  },
  {
    id: "hydroponics",
    title: "Hydroponic balconies",
    image: hydroponic,
    alt: "Troughs of lettuce and herbs along the railing of a sunny school corridor",
    intro:
      "Sunny corridors can carry slim troughs where plants grow in water and nutrients instead of soil. Vertical gardens suit unused corners and some classroom balconies. Troughs never narrow the walkway.",
    students: "Test the water, top up nutrients under guidance and record growth each week.",
    adults: "The school checks railing strength, drainage and safe heights before anything goes up.",
    measure: "Harvest weight and water used",
  },
  {
    id: "energy",
    title: "Renewable energy",
    image: solar,
    alt: "Solar panels on a flat school roof with trees and the city skyline behind",
    intro:
      "Rooftops get sun all day. Solar panels can power lights, fans and the pumps that serve the garden. Small wind turbines are an option only if a site study shows they would work.",
    students: "Read the meter, plot sunny days against cloudy ones and look for ways to use less.",
    adults: "Licensed installers and the school's maintenance team look after the system.",
    measure: "Units (kWh) generated and used",
  },
  {
    id: "water",
    title: "Water circularity",
    image: water,
    alt: "Rainwater running from a tiled roof into a green tank that feeds a vegetable bed",
    intro:
      "Rain that falls on the roof can be stored and used on the garden. Suitable treated water can go to landscaping. Drip lines put water at the roots, where it is needed.",
    students: "Track rainfall and tank levels, find leaks and carry a reusable bottle.",
    adults: "Staff clean filters and test treated water before it is reused. It is never for drinking.",
    measure: "Litres harvested, saved and safely reused",
  },
  {
    id: "campus",
    title: "Greener campuses",
    image: campus,
    alt: "A shaded courtyard with flowering shrubs, a stone bench and a red earth path",
    intro:
      "Fruit trees go in open spaces and timber trees along the boundary. Flowers bring back bees and butterflies. More shade means a cooler place to learn and play.",
    students: "Adopt a tree, water it through the dry months and log its height and health.",
    adults: "Gardeners choose species that suit the soil, the space and the buildings nearby.",
    measure: "Trees alive one year after planting",
  },
  {
    id: "zero-discharge",
    title: "Zero discharge and net zero",
    image: zero,
    alt: "An aerial view of a small campus with solar roofs, vegetable beds and a planted pond",
    intro:
      "Put the other eight parts together and very little leaves the campus as waste. That is the aim: a zero-discharge school moving towards net zero by 2030, as far as studies and checks show is possible.",
    students: "Publish the school's own results every term, including what did not work.",
    adults: "The school reviews the figures and seeks outside checks before making any claim.",
    measure: "Residual waste and carbon footprint",
  },
];

export const loop = [
  { title: "Eat thoughtfully", text: "Take only what you need." },
  { title: "Separate and weigh", text: "Food scraps in one bin, dry leaves in another. An adult weighs them." },
  { title: "Make biogas", text: "Scraps become fuel in a staff-run digester." },
  { title: "Make compost", text: "Leaves break down into food for the soil." },
  { title: "Feed the garden", text: "Mature compost goes to the beds." },
  { title: "Grow and share", text: "The harvest returns to the plate." },
];

/** The founding method, in the client's own order. */
export const steps = [
  { title: "Measure", text: "Conduct a baseline study of school food waste, consumption patterns and how waste is disposed of today." },
  { title: "Reduce and segregate", text: "Encourage students to take only what they need. Collect unavoidable food waste, garden residues and dry waste separately." },
  { title: "Recover", text: "Explore professionally operated biogas systems to support school kitchens, cookery clubs and common-area lighting where feasible." },
  { title: "Regenerate", text: "Convert safely treated organic residues into mature, tested compost for school gardens." },
  { title: "Grow", text: "Engage children in hands-on, supervised cultivation, harvesting and learning about their food." },
  { title: "Replicate", text: "Document the results, develop an implementation guide and help other schools establish their own Green Gangs." },
  { title: "Plant and nurture", text: "Plant fruit-bearing trees throughout the campus, creating a living food forest that children can nurture, observe and harvest for years to come." },
];

export const objectives = [
  "Reduce food waste and promote responsible consumption.",
  "Introduce source segregation and practical waste measurement.",
  "Convert suitable organic waste into biogas and safely recover nutrients for school gardens.",
  "Encourage children to grow their own food and understand the circular economy.",
  "Create opportunities for local farmers to share their knowledge and expertise.",
  "Explore the economic value of verified environmental action, including resource savings and carbon credits where eligible.",
  "Build a nationwide network of young environmental leaders.",
];

export const measures = [
  { title: "Food waste reduced and diverted", how: "Weigh the lunch bins", unit: "grams per student-day, total kg", who: "Adult caretaker", often: "Every school day" },
  { title: "Energy generated and used", how: "Read the solar and gas meters", unit: "kWh and cooking hours", who: "Students with maintenance staff", often: "Weekly" },
  { title: "Water saved and safely reused", how: "Read tank levels and flow meters", unit: "litres", who: "Water team", often: "Weekly" },
  { title: "Food grown and harvested", how: "Weigh each harvest", unit: "kg by crop", who: "Garden team", often: "At each harvest" },
  { title: "Trees planted and surviving", how: "Check every tagged tree", unit: "% alive after one year", who: "Tree guardians", often: "Every term" },
  { title: "Students and staff taking part", how: "Keep a sign-in sheet", unit: "active members", who: "Student leads", often: "Monthly" },
  { title: "Residual waste sent for recovery", how: "Weigh what leaves the campus", unit: "kg by type", who: "Support staff", often: "Weekly" },
  { title: "Carbon footprint tracked", how: "Combine energy, waste and travel data", unit: "kg CO₂e", who: "Teachers with an adviser", often: "Yearly" },
];

export const films = [
  {
    file: "circular-economy",
    title: "From lunchbox to soil",
    seconds: 32,
    text: "Leftovers are weighed. A staff-run digester turns them into gas for cooking. Treated, mature compost feeds the garden, and the harvest goes back to the plate.",
  },
  {
    file: "growboxes",
    title: "GrowBoxes on the wall",
    seconds: 27,
    text: "Solar-powered GrowBoxes line the compound wall and playground edges. Students grow vegetables with their teachers, and the playground stays free.",
  },
  {
    file: "water",
    title: "Closing the water loop",
    seconds: 23,
    text: "Rainwater is collected from school rooftops, stored and used responsibly. Suitable treated water is reused for landscaping.",
  },
  {
    file: "balconies",
    title: "Green balconies",
    seconds: 23,
    text: "Hydroponic troughs run along sunny balconies and classroom corridors, with walkways and exits kept clear.",
  },
];

export const faqs = [
  {
    q: "Has the project started at Vidyaniketan School?",
    a: "Not yet. The pilot is a proposal. It needs the school's approval, and Mrs. Hansa Vithani's agreement to mentor it, before any work begins.",
  },
  {
    q: "Who can join the Green Gang?",
    a: "Students, teachers, parents, school support staff and neighbours. Anyone under 18 needs a parent or guardian to register with them.",
  },
  {
    q: "Does it cost anything to join?",
    a: "No. This website does not sell anything, charge a fee or collect donations.",
  },
  {
    q: "Can our school take part?",
    a: "Yes, we would like to hear from you. Send an enquiry and tell us about your campus. The practical guide will come out of the first pilot, and early schools can help shape it.",
  },
  {
    q: "Does a school have to install a biogas plant?",
    a: "No. The first request is only for permission to run a 12 to 15 school-day waste audit. Collected leftovers go to an authorised operator. Any equipment on campus would be decided later, from the measured results.",
  },
  {
    q: "Will it take time away from lessons?",
    a: "No. Children finish lunch, empty unavoidable leftovers into a marked bin and carry on with their day. An adult does the weighing and recording.",
  },
  {
    q: "Is it safe for children?",
    a: "Students sort, measure, plant and learn. Trained adults run the digester, the electrical systems and any water treatment, in areas students do not enter.",
  },
  {
    q: "Are the pictures on this website real?",
    a: "They are AI-generated pictures that show the idea. They are not photographs of Vidyaniketan School or of real students. We will add real photographs, with permission, once work begins.",
  },
  {
    q: "What happens after I register?",
    a: "Your answers are emailed to the team and an acknowledgement goes to the adult contact address. For anyone under 18, we wait for the parent or guardian to reply before doing anything else.",
  },
];
