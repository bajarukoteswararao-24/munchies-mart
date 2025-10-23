import { Navbar } from "@/components/Navbar";
import { FoodCard } from "@/components/FoodCard";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { User } from "@supabase/supabase-js";
import foodBurger from "@/assets/food-burger.jpg";
import foodPizza from "@/assets/food-pizza.jpg";
import foodPasta from "@/assets/food-pasta.jpg";
import foodWings from "@/assets/food-wings.jpg";
import foodSalad from "@/assets/food-salad.jpg";

const foodItems = [
  { id: "1", name: "Gourmet Burger", price: 299, image: foodBurger },
  { id: "2", name: "Margherita Pizza", price: 399, image: foodPizza },
  { id: "3", name: "Pasta Primavera", price: 249, image: foodPasta },
  { id: "4", name: "Crispy Wings", price: 349, image: foodWings },
  { id: "5", name: "Caesar Salad", price: 199, image: foodSalad },
  { id: "6", name: "Deluxe Burger", price: 349, image: foodBurger },
];

const FoodItems = () => {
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

  const handleAddToCart = async (item: typeof foodItems[0]) => {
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
        item_type: "food",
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
          <h1 className="text-4xl font-bold mb-4">Our Food Menu</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our delicious selection of freshly prepared meals
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {foodItems.map((item) => (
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

export default FoodItems;
