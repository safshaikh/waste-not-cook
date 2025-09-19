import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Users, CheckCircle2, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  usedIngredientCount: number;
  missedIngredientCount: number;
  missedIngredients: Array<{
    name: string;
  }>;
  usedIngredients: Array<{
    name: string;
  }>;
}

interface RecipeDetails {
  instructions: string;
  summary: string;
  extendedIngredients: Array<{
    name: string;
    original: string;
  }>;
}

interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RecipeModal = ({ recipe, isOpen, onClose }: RecipeModalProps) => {
  const [recipeDetails, setRecipeDetails] = useState<RecipeDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (recipe && isOpen) {
      // Simulate API call for recipe details
      setLoading(true);
      setTimeout(() => {
        setRecipeDetails({
          instructions: "1. Prepare all ingredients by washing and chopping as needed.\n2. Heat oil in a large pan over medium heat.\n3. Add ingredients according to recipe requirements.\n4. Cook for the specified time, stirring occasionally.\n5. Season to taste and serve hot.\n6. Garnish with fresh herbs if desired.",
          summary: "A delicious and easy-to-make recipe that combines fresh ingredients for a satisfying meal. Perfect for any occasion and suitable for the whole family.",
          extendedIngredients: [
            { name: "main ingredient", original: "2 cups main ingredient, chopped" },
            { name: "seasoning", original: "1 tsp seasoning blend" },
            { name: "oil", original: "2 tbsp cooking oil" },
            { name: "herbs", original: "Fresh herbs for garnish" }
          ]
        });
        setLoading(false);
      }, 1000);
    }
  }, [recipe, isOpen]);

  if (!recipe) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            {recipe.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img 
              src={recipe.image} 
              alt={recipe.title}
              className="w-full h-64 object-cover rounded-lg"
            />
            
            <div className="flex items-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-fresh-green" />
                <span>{recipe.readyInMinutes} minutes</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4 text-fresh-green" />
                <span>{recipe.servings} servings</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-fresh-green" />
                You Have ({recipe.usedIngredientCount})
              </h3>
              <div className="flex flex-wrap gap-1">
                {recipe.usedIngredients.map((ingredient, index) => (
                  <Badge key={index} className="bg-fresh-green-light text-foreground">
                    {ingredient.name}
                  </Badge>
                ))}
              </div>
            </div>
            
            {recipe.missedIngredientCount > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-warm-orange" />
                  You Need ({recipe.missedIngredientCount})
                </h3>
                <div className="flex flex-wrap gap-1">
                  {recipe.missedIngredients.map((ingredient, index) => (
                    <Badge key={index} variant="outline" className="border-warm-orange text-warm-orange">
                      {ingredient.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <Separator className="my-6" />
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin h-8 w-8 border-2 border-fresh-green border-t-transparent rounded-full"></div>
          </div>
        ) : recipeDetails && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-3">All Ingredients</h3>
              <ul className="space-y-2">
                {recipeDetails.extendedIngredients.map((ingredient, index) => (
                  <li key={index} className="text-sm text-muted-foreground">
                    • {ingredient.original}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-3">Instructions</h3>
              <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                {recipeDetails.instructions}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};