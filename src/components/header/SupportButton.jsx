import './SupportButton.css'

function SupportButton(props) {
  return (
    <button className="support-button" {...props}>
      <span className="support-icon">●</span>
      <span className="support-text">24*7 Support</span>
    </button>
  )
}

export default SupportButton
