export interface Product {
  id: string;
  model: string;
  name: string;
  category: string;
  speed: string;
  application: string;
  description?: string;
  keySpec?: string;
}

export const productCategories = [
  "All",
  "Overlock",
  "Flatlock",
  "Buttonhole",
  "Bar Tack",
  "Special"
];

export const products: Product[] = [
  {
    id: "1",
    model: "NB-747F",
    name: "5-Thread Overlock Machine",
    category: "Overlock",
    speed: "8500 SPM",
    keySpec: "3/4/5 thread overlock",
    application: "T-shirts, knitwear"
  },
  {
    id: "2",
    model: "NB-737E",
    name: "3/4-Thread Overlock Machine",
    category: "Overlock",
    speed: "7000 SPM",
    keySpec: "Electronic differential feed",
    application: "Underwear, sportswear"
  },
  {
    id: "3",
    model: "NB-606E",
    name: "Flatlock Interlock Machine",
    category: "Flatlock",
    speed: "6500 SPM",
    keySpec: "Cylinder bed",
    application: "Sportswear seams, waistbands"
  },
  {
    id: "4",
    model: "NB-781B",
    name: "Single Needle Flatlock Machine",
    category: "Flatlock",
    speed: "6000 SPM",
    keySpec: "Flat bed",
    application: "T-shirts, undergarments"
  },
  {
    id: "5",
    model: "NB-1790A",
    name: "Electronic Buttonhole Machine",
    category: "Buttonhole",
    speed: "2700 RPM",
    keySpec: "Eyelet/straight buttonhole",
    application: "Shirts, jackets, trousers"
  },
  {
    id: "6",
    model: "NB-373",
    name: "Button Sewing Machine",
    category: "Special",
    speed: "2000 RPM",
    keySpec: "2/4 hole buttons",
    application: "Shirts, uniforms"
  },
  {
    id: "7",
    model: "NB-1850",
    name: "Electronic Bar Tack Machine",
    category: "Bar Tack",
    speed: "3200 RPM",
    keySpec: "Programmable patterns",
    application: "Jeans, bags, workwear"
  },
  {
    id: "8",
    model: "NB-8B",
    name: "Double Needle Lockstitch Machine",
    category: "Special",
    speed: "5500 SPM",
    keySpec: "Needle gauge: 1/4\" to 3/4\"",
    application: "Jeans, thick fabrics"
  },
  {
    id: "9",
    model: "NB-GK35",
    name: "Direct Drive Straight Stitch Machine",
    category: "Special",
    speed: "5000 SPM",
    keySpec: "Servo motor",
    application: "General garment, leather"
  },
  {
    id: "10",
    model: "NB-W500",
    name: "Computer Controlled Sewing Machine",
    category: "Special",
    speed: "2500 SPM",
    keySpec: "200 built-in patterns",
    application: "Logos, emblems, labels"
  }
];
