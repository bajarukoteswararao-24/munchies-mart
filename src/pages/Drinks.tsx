import { Navbar } from "@/components/Navbar";
import { FoodCard } from "@/components/FoodCard";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { User } from "@supabase/supabase-js";
import drinkOrange from "@/assets/drink-orange.jpg";
import drinkCoffee from "@/assets/drink-coffee.jpg";
import drinkSmoothie from "@/assets/drink-smoothie.jpg";
import drinkCola from "@/assets/drink-cola.jpg";

const drinkItems = [
  { id: "1", name: "Fresh Orange Juice", price: 99, image: drinkOrange },
  { id: "2", name: "Iced Coffee", price: 129, image: drinkCoffee },
  { id: "3", name: "Berry Smoothie", price: 149, image: drinkSmoothie },
  { id: "4", name: "Cola", price: 79, image: drinkCola },
  { id: "5", name: "Mango Smoothie", price: 149, image: drinkSmoothie },
  { id: "6", name: "Cold Brew Coffee", price: 159, image: drinkCoffee },
];

const Drinks = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAddToCart = async (item: typeof drinkItems[0]) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be logged in to add items to cart",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    try {
      const { error } = await supabase.from("cart_items").insert({
        user_id: user.id,
        item_name: item.name,
        item_type: "drink",
        price: item.price,
        quantity: 1,
        image_url: item.image,
      });

      if (error) throw error;

      toast({
        title: "Added to cart!",
        description: `${item.name} has been added to your cart`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Drinks Menu</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Refresh yourself with our selection of beverages
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {drinkItems.map((item) => (
            <FoodCard
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              onAddToCart={() => handleAddToCart(item)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Drinks;
