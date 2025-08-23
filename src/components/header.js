import * as React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faInstagram,
  faTiktok,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons"
import name from "../images/name.png"
import {
  HeaderComponent,
  HeaderLink,
  IconLink,
  Icons,
  ListItem,
  Subscribe,
  UList,
} from "./header.jsx"

const Header = () => (
  <HeaderComponent>
    <HeaderLink to="/">
      <img alt="my-name" height={70} src={name} />
    </HeaderLink>
    <UList>
      <ListItem>Home</ListItem>
      <ListItem>Blog</ListItem>
      <ListItem>About</ListItem>
      <ListItem>Contact</ListItem>
    </UList>
    <Icons>
      <IconLink
        href="https://www.instagram.com/jay_ooh_y/"
        aria-label="Instagram"
      >
        <FontAwesomeIcon icon={faInstagram} />
      </IconLink>
      <IconLink href="" aria-label="Tiktok">
        <FontAwesomeIcon icon={faTiktok} />
      </IconLink>
      <IconLink
        href="https://www.linkedin.com/in/joy-ogukah-b4aba7275/"
        aria-label="LinkedIn"
      >
        <FontAwesomeIcon icon={faLinkedin} />
      </IconLink>
      <IconLink href="https://github.com/jayoohy" aria-label="Github">
        <FontAwesomeIcon icon={faGithub} />
      </IconLink>
      <Subscribe> Subscribe</Subscribe>
    </Icons>
  </HeaderComponent>
)

export default Header
