import Products from "./Products.jsx";
import Rating from "./Rating.jsx";
import { Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function formatName(user) {
  return user.firstName + ' ' + user.lastName;
}

function App() {
  const user = {
      firstName: "James",
      lastName: "Bridges",
      imageUrl: "https://picsum.photos/200/300"
  };
  let isValid = false;
  return (
    <div>
      <Products />
    </div>
  );
}

export default App;
