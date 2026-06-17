import Recipe from './components/Recipe/Recipe'
import recipes from './recipes.json'

function App() {
  return (
    <div>
      {recipes.map(recipe => (<Recipe key={recipe.name} {...recipe}/>))}
    </div>
  );
}

export default App;




