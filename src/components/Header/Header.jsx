// import a css file containig header styles
import './Header.css';
import NavigationComponent from '../Navigation/Navigation';
// Create a Header function returning the HTML of header block
export function Header() {
  return (
    <header className="header">
      <h1 className="header__title">Site Name</h1>
      <NavigationComponent />
    </header>
  );
}

// Add a default export statement for Header component to use it in the other files
export default Header;
