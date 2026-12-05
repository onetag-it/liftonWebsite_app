import { imageUrl } from "../../config/images";
const partners = [
  'Indian_Railways.png',
  'National_Thermal_Power_logo.svg',
  'midcLogo.fe5ca28d.svg',
  'MOIL_(company).svg',
  'tribal-logo.jpg',
  'rtmnu-logo.png',
  'Power_Grid_Corporation_of_India_Logo.svg',
  'demo-hosting-logo-white.png',
  'GMR_Group_(logo).svg',
  'logo_sticky.svg',
  'Software_Technology_Parks_of_India_logo.jpg',
  'Employee_State_Insurance_Corporation_Logo.png',
  "Prime_Minister_Gati_Shakti_(or_'PM_Gati_Shakti')_logo.png",
  'Artboard 1.svg',
];

export const partnersItems = partners.map((name) => imageUrl('images/Partners/' + name));
