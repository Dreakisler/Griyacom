import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  title: string;
  price: string;
  image: string;
}

const ProductCard = ({ title, price, image }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
      <div className="aspect-square overflow-hidden bg-secondary/20">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-2xl font-bold text-primary mb-4">{price}</p>
        <Button className="w-full bg-primary hover:bg-accent text-primary-foreground group">
          <ShoppingCart className="mr-2 group-hover:rotate-12 transition-transform" size={18} />
          Beli Sekarang
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
