import ProductCard from "./ProductCard";
import laptop1 from "@/assets/HP Victus.avif";
import laptop2 from "@/assets/ASUS ROG.webp";
import laptop3 from "@/assets/Lenovo Legion i5.webp";
import monitor from "@/assets/product-monitor.jpg";

const Products = () => {
  const products = [
    {
      title: "HP Victus 15",
      price: "Rp 12.999.000",
      image: laptop1,
    },
    {
      title: "ASUS ROG Strix G16",
      price: "Rp 26.990.000",
      image: laptop2,
    },
    {
      title: "Lenovo Legion 5i",
      price: "Rp 23.499.000",
      image: laptop3,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">Produk Terbaru</h2>
          <p className="text-muted-foreground text-lg">
            Pilihan terbaik untuk kebutuhan teknologi Anda
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {products.map((product, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
