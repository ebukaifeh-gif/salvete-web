import {Plane,ShoppingBasket,Sparkles,Clock3,CalendarDays,Shirt} from "lucide-react";
const icons={plane:Plane,basket:ShoppingBasket,sparkles:Sparkles,clock:Clock3,calendar:CalendarDays,shirt:Shirt};
export default function ServiceVisual({icon}:{icon:string}){const Icon=icons[icon as keyof typeof icons]??Sparkles;return <div className={`service-visual visual-${icon}`} aria-hidden="true"><span/><Icon size={46} strokeWidth={1.25}/><span/></div>}
