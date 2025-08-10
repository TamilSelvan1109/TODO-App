import { userContext } from "../App";

function Header() {
  return (
    <userContext.Consumer>
      {(user) => (
        <header>
          <h1>TO-DO LIST</h1>
          <h3
            style={{
              backgroundColor: "white",
              color: "darkblue",
              padding: "5px 13px",
              borderRadius: "50px",
              marginRight: "10px",
            }}
          >
            {user.slice(0, 1).toUpperCase()}
          </h3>
        </header>
      )}
    </userContext.Consumer>
  );
}

export default Header;
