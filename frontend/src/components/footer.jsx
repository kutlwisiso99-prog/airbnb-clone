import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Airbnb Clone.
        Zaio Capstone Project.
      </p>
    </footer>
  );
}

export default Footer;