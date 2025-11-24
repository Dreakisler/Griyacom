import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Laptop, Package } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Wrench className="w-12 h-12 text-primary" />,
      title: "Griyacom Service",
      description: "Layanan service dan perbaikan komputer dengan teknisi berpengalaman. Diagnosa gratis dan garansi service.",
    },
    {
      icon: <Laptop className="w-12 h-12 text-primary" />,
      title: "Griyacom Notebook",
      description: "Penjualan notebook original dari berbagai brand ternama dengan harga kompetitif dan garansi resmi.",
    },
    {
      icon: <Package className="w-12 h-12 text-primary" />,
      title: "Griyacom Accessories",
      description: "Aksesoris IT lengkap dari mouse, keyboard, hingga komponen komputer dengan kualitas terjamin.",
    },
  ];

  return (
    <section id="layanan" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">Layanan Kami</h2>
          <p className="text-muted-foreground text-lg">
            Solusi lengkap untuk kebutuhan IT Anda
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="mb-4 inline-block p-3 bg-secondary/50 rounded-lg hover:animate-float">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
