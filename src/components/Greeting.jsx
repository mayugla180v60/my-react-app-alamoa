const Greeting = ({ name = "Guest", age, isLoggedIn}) => {
  return (
  <div>
    <h1>{isLoggedIn ? 'Welcome back!' : 'Please sign up.'}</h1>
    <h2>Hello, {name}!</h2>
    <p>Age, {age}</p>
  </div>
  );
};

export default Greeting;