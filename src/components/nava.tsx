import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "16px", padding: "12px" }}>
      
      {/* 
        STUDENT EXERCISE 1: Understaning NavLink vs Link
        Notice we are using 'NavLink' here instead of a standard 'Link'.
        Question to think about: What special superpower does NavLink give us 
        that a standard Link component doesn't? (Hint: look at the style prop below).
      */}
      <NavLink
        to="/"
        /* 
          STUDENT EXERCISE 2: The Magic Arrow Function
          Instead of just passing a normal style object, we are passing a function.
          React Router automatically passes an object containing an 'isActive' boolean 
          into this function depending on whether the current browser URL matches the 'to' prop.
          
          TASK: Read the ternary operator below. What color will the text be 
          when you are sitting on the Home page vs when you navigate away?
        */
        style={({ isActive }) => ({
          color: isActive ? "blue" : "purple",
          fontWeight: isActive ? "bold" : "normal", // CHALLENGE: Try adding a bold font weight when active!
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/issues"
        style={({ isActive }) => ({
          color: isActive ? "blue" : "black",
        })}
      >
        Issues
      </NavLink>

      {/* 
        STUDENT PRACTICE ZONE:
        STEP 1: Uncomment the code below.
        STEP 2: Create a new link that points to a "/profile" route.
        STEP 3: Make the active text color change to "green" instead of "blue" when active.
      */}
      {/* 
      <NavLink
        to="..."
        style={({ isActive }) => ({
          color: ...,
        })}
      >
        Profile
      </NavLink> 
      */}

    </nav>
  );
}