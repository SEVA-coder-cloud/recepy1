import {
  Card,
  Image,
  InfoList
} from './Recipe.styled';

function Recipe({ name ="Recipe", src="https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png" }) {
  return (
    <Card>
      <Image alt={name} src={src} /> 
      <InfoList></InfoList>
    </Card>
  );
}

export default Recipe;

