import { Link } from "react-router-dom";
import { Footer } from "unicornial-ui";
import Logo from "../../assets/logo.svg";
import { README, REPO } from "../../constants/landing";

export default function SiteFooter() {
  return (
    <Footer themeVariant="glass" className="wrap section mb-6">
      <Footer.Brand logo={Logo} title="Unicornial UI">
        A lightweight, all-in-one React component library from Unicornial Software.
      </Footer.Brand>
      <div className="flex flex-wrap gap-14">
        <Footer.Column title="Library">
          <Footer.Link as={Link} to="/docs">
            Docs
          </Footer.Link>
          <Footer.Link href={README}>Quick start</Footer.Link>
        </Footer.Column>
        <Footer.Column title="Community">
          <Footer.Link href={REPO}>GitHub repository</Footer.Link>
          <Footer.Link href="https://github.com/unicornial-software">
            Unicornial Software
          </Footer.Link>
        </Footer.Column>
      </div>
    </Footer>
  );
}
