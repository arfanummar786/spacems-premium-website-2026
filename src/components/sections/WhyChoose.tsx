import { Compass, Factory, PencilRuler, ShieldCheck, Settings2, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const items = [
  { icon: Compass, title: "Workspace expertise", text: "Furniture planned around how people actually work – from focused desks to boardrooms and breakout spaces." },
  { icon: ShieldCheck, title: "Product quality", text: "Products designed, engineered and evaluated in-house before they leave the factory floor." },
  { icon: PencilRuler, title: "Functional design", text: "Modular, ergonomic solutions that balance comfort, durability and a clean visual language." },
  { icon: Settings2, title: "Customisation", text: "Finish, colour palette and scale tailored to each brief, so the furniture fits the space and the brand." },
  { icon: Factory, title: "Manufacturing capabilities", text: "Dedicated woodworking, metalworking and powder-coating units for end-to-end manufacturing control." },
  { icon: Truck, title: "Project execution", text: "A process that runs from envisioning and engineering to fabrication, delivery and integration on site." },
];

export function WhyChoose({ tone = "ivory" }: { tone?: "ivory" | "white" }) {
  return (
    <section className={`section ${tone === "ivory" ? "bg-ivory-light" : "bg-white"}`}>
      <div className="container-x">
        <SectionHeader
          eyebrow="Why SpaceMS"
          title={
            <>
              Designed with intent.
              <br className="hidden sm:block" /> Built to perform.
            </>
          }
          text="From the first sketch to the final installation, SpaceMS keeps design, engineering and manufacturing under one roof."
        />
        <ul className="mt-16 grid border-l border-t border-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={(i % 3) * 0.08} className="group border-b border-r border-line p-8 transition-colors duration-500 hover:bg-white sm:p-10 lg:p-12">
              <it.icon className="h-8 w-8 text-sage transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-8 text-xl font-medium tracking-tight">{it.title}</h3>
              <p className="body mt-3">{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
