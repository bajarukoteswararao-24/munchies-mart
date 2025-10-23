import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface FoodCardProps {
  name: string;
  price: number;
  image: string;
  onAddToCart: () => void;
}

export const FoodCard = ({ name, price, image, onAddToCart }: FoodCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-[var(--shadow-hover)] transition-all duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-foreground">{name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">₹{price}</span>
          <Button size="sm" onClick={onAddToCart} className="gap-2">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
