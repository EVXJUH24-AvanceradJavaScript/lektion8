import { Anchor, Nav } from "grommet";
import { ChatOption, Home, Notification } from "grommet-icons";

export function Navbar() {
  return (
    <Nav direction="row" background="brand" pad="medium" fill="horizontal">
      <Anchor icon={<Home />} hoverIndicator />
      <Anchor icon={<Notification />} hoverIndicator />
      <Anchor icon={<ChatOption />} hoverIndicator />
    </Nav>
  );
}
