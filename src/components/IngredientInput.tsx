import { useState, KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

interface IngredientInputProps {
  ingredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
  onSearch: () => void;
}

export const IngredientInput = ({ ingredients, onIngredientsChange, onSearch }: IngredientInputProps) => {
  const [currentIngredient, setCurrentIngredient] = useState("");

  const addIngredient = () => {
    if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim().toLowerCase())) {
      onIngredientsChange([...ingredients, currentIngredient.trim().toLowerCase()]);
      setCurrentIngredient("");
    }
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(ingredients.filter(item => item !== ingredient));
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Enter an ingredient (e.g., chicken, tomatoes, rice)"
          value={currentIngredient}
          onChange={(e) => setCurrentIngredient(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 border-fresh-green/30 focus:border-fresh-green focus:ring-fresh-green"
        />
        <Button 
          onClick={addIngredient}
          size="icon"
          className="bg-fresh-green hover:bg-fresh-green/90 text-white"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <Badge
              key={ingredient}
              variant="secondary"
              className="bg-ingredient-tag text-foreground px-3 py-1 text-sm capitalize cursor-pointer hover:bg-fresh-green-light transition-colors"
            >
              {ingredient}
              <X
                className="h-3 w-3 ml-2 hover:text-destructive"
                onClick={() => removeIngredient(ingredient)}
              />
            </Badge>
          ))}
        </div>
      )}
      
      {ingredients.length > 0 && (
        <Button 
          onClick={onSearch}
          className="w-full bg-fresh-green hover:bg-fresh-green/90 text-white font-medium py-3"
        >
          Find Recipes ({ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''})
        </Button>
      )}
    </div>
  );
};