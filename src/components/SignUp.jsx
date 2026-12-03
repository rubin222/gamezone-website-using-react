
function SignUp() {
  return (
    <div className="signup-page">
      <div className="signup-container">

        <h1>GAME<span>ZONE</span></h1>
        <h2>Create Your Account</h2>
        <p>Join the GameZone community!</p>

        <form className="signup-form">

          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="text"
            placeholder="Username"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            required
          />

          <label className="terms">
            <input type="checkbox" required />
            I agree to the Terms and Conditions
          </label>

          <button type="submit">
            Create Account
          </button>

        </form>

        <p className="login-link">
          Already have an account? <a href="/login">Login</a>
        </p>

      </div>
    </div>
  );
}

export default SignUp;
