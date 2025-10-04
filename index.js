import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3001;

const recipeJSON = `
[
  {
    "id": "0001",
    "type": "main dish",
    "name": "Doro Wot",
    "price": "$7.99",
    "ingredients": {
      "protein": {
        "name": "Chicken",
        "preparation": "Slow-cooked in spicy berbere sauce"
      },
      "salsa": {
        "name": "Spicy Berbere Sauce",
        "spiciness": "Hot"
      },
      "toppings": [
        {
          "name": "Injera",
          "quantity": "2 pieces",
          "ingredients": ["Teff flour", "Water"]
        },
        {
          "name": "Boiled Egg",
          "quantity": "1 ",
          "ingredients": ["Egg"]
        }
      ]
    }
  },
  {
    "id": "0002",
    "type": "main dish",
    "name": "Kitfo",
    "price": "$8.49",
    "ingredients": {
      "protein": {
        "name": "Beef",
        "preparation": "Minced and seasoned with mitmita & niter kibbeh"
      },
      "salsa": {
        "name": "Mitmita Spice Mix",
        "spiciness": "Very Hot"
      },
      "toppings": [
        
        {
          "name": "Injera",
          "quantity": "2 pieces",
          "ingredients": ["Teff flour", "Water"]
        }
      ]
    }
  },
  {
    "id": "0003",
    "type": "main dish",
    "name": "Shiro",
    "price": "$5.99",
    "ingredients": {
      "protein": {
        "name": "Chickpea Powder",
        "preparation": "Slow-cooked with onions, garlic, and oil"
      },
      "salsa": {
        "name": "Shiro Sauce",
        "spiciness": "Mild to Medium"
      },
      "toppings": [
        {
          "name": "Injera",
          "quantity": "3 pieces",
          "ingredients": ["Teff flour", "Water"]
        }
       
      ]
    }
  }
]`;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
let data;
app.get("/", (req, res) => {
  res.render("index.ejs", { recipe: data });
});

app.post("/recipe", (req, res) => {
  switch (req.body.choice) {
    case "Doro Wot":
      data = JSON.parse(recipeJSON)[0];
      break;
    case "Kitfo":
      data = JSON.parse(recipeJSON)[1];
      break;
    case "Shiro":
      data = JSON.parse(recipeJSON)[2];
      break;
    default:
      break;
  }
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
