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
    students:
      "Finish their lunch, empty unavoidable leftovers into the right bin, and chart the class totals with a teacher.",
    adults: "A caretaker weighs, records and collects the waste once a day, and keeps the area clean.",
    measure: "Grams of food waste per student each school day",
  },
  {
    id: "biogas",
    title: "Biogas and energy recovery",
    image: biogas,
    alt: "A dark green biogas dome behind a tall mesh fence with a padlocked gate, banana plants behind it",
    intro:
      "At first, sorted leftovers go to an authorised biogas operator. If a school has enough steady waste, a small professionally installed digester can follow, in a zone for adults only. Food scraps release biogas as they break down, and that gas can fuel a stove in the school kitchen. If there is enough gas, a suitable generator could help light common areas.",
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
    alt: "A long dark green shipping container with the Hasire Usiru logo and name on its side, in a school courtyard, with racks of leafy greens behind one long window, a ramp to its door and solar panels along the roof",
    intro:
      "Compound walls and playground edges are often empty. A GrowBox is a portable shipping container, 40 feet long and 10 feet wide, turned into an indoor farm. Racks of vegetables grow behind a long window, a ramp leads to the door, and solar panels on the roof supply power. It stands along the wall, so the playground stays free, and it can be moved if the school needs the space.",
    students: "Sow, tend and harvest leafy greens, and compare how each box performs.",
    adults:
      "Staff check the electrics, the ventilation and the doors, and keep paths, gates and emergency routes clear.",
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
