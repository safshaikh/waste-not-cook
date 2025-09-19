import { useState } from "react";
import { IngredientInput } from "@/components/IngredientInput";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeModal } from "@/components/RecipeModal";
import { ChefHat, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-ingredients.jpg";

// Mock data for demonstration
const mockRecipes = [
  {
    id: 1,
    title: "Mediterranean Chicken Bowl with Fresh Vegetables",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    readyInMinutes: 25,
    servings: 4,
    usedIngredientCount: 3,
    missedIngredientCount: 2,
    missedIngredients: [{ name: "feta cheese" }, { name: "olive oil" }],
    usedIngredients: [{ name: "chicken" }, { name: "tomatoes" }, { name: "bell peppers" }]
  },
  {
    id: 2,
    title: "Hearty Vegetable Stir Fry with Garlic",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    readyInMinutes: 15,
    servings: 2,
    usedIngredientCount: 4,
    missedIngredientCount: 1,
    missedIngredients: [{ name: "soy sauce" }],
    usedIngredients: [{ name: "bell peppers" }, { name: "onions" }, { name: "garlic" }, { name: "tomatoes" }]
  },
  {
    id: 3,
    title: "Classic Tomato Basil Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    readyInMinutes: 20,
    servings: 3,
    usedIngredientCount: 2,
    missedIngredientCount: 3,
    missedIngredients: [{ name: "pasta" }, { name: "basil" }, { name: "parmesan" }],
    usedIngredients: [{ name: "tomatoes" }, { name: "garlic" }]
  }
];

const Index = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (ingredients.length === 0) {
      toast({
        title: "Add some ingredients!",
        description: "Please add at least one ingredient to find recipes.",
        variant: "destructive"
      });
      return;
    }

    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      // Filter mock recipes based on ingredients (simple simulation)
      const filteredRecipes = mockRecipes.filter(recipe => 
        recipe.usedIngredients.some(ingredient => 
          ingredients.includes(ingredient.name.toLowerCase())
        )
      );
      
      setRecipes(filteredRecipes);
      setIsSearching(false);
      
      toast({
        title: "Recipes found!",
        description: `Found ${filteredRecipes.length} recipe${filteredRecipes.length !== 1 ? 's' : ''} with your ingredients.`
      });
    }, 1500);
  };

  const handleRecipeClick = (recipe: any) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <ChefHat className="h-12 w-12 text-fresh-green" />
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              Recipe Finder
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Turn your available ingredients into delicious meals. No more wondering "what can I cook?"
          </p>
          
          <IngredientInput
            ingredients={ingredients}
            onIngredientsChange={setIngredients}
            onSearch={handleSearch}
          />
        </div>
      </section>

      {/* Search Results */}
      {(isSearching || recipes.length > 0) && (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="h-6 w-6 text-fresh-green" />
              <h2 className="text-2xl font-bold text-foreground">
                {isSearching ? "Searching for recipes..." : `Found ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''}`}
              </h2>
            </div>
            
            {isSearching ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card rounded-lg p-4 animate-pulse">
                    <div className="bg-muted h-48 rounded-md mb-4"></div>
                    <div className="bg-muted h-4 rounded mb-2"></div>
                    <div className="bg-muted h-4 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onClick={handleRecipeClick}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Empty State */}
      {!isSearching && recipes.length === 0 && ingredients.length === 0 && (
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-fresh-green-light rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <ChefHat className="h-10 w-10 text-fresh-green" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Ready to cook something amazing?
            </h3>
            <p className="text-muted-foreground">
              Add your ingredients above and discover recipes you can make right now!
            </p>
          </div>
        </section>
      )}

      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Index;