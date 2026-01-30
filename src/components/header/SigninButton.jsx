import './SigninButton.css'

function SigninButton(props) {
  return (
    <button className="signin-button" {...props}>
      <span className="signin-icon">👤</span>
      <span className="signin-text">Signin / Signup</span>
    </button>
  )
}

export default SigninButton
