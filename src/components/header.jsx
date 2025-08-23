import { Link } from "gatsby"
import styled from "styled-components"

export const HeaderComponent = styled.header`
  margin: 0 auto;
  padding: var(--space-4) var(--size-gutter);
  padding-top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const HeaderLink = styled(Link)`
  text-decoration: none;
  font-size: 32px;
  font-weight: 700;
  color: black;
`
export const UList = styled.ul`
  list-style: none;
  display: flex;
  margin-left: 0;
  margin-bottom: 15px;
  cursor: pointer;
`
export const ListItem = styled.li`
  padding: 10px;
  &:hover {
    color: #b00964;
    text-decoration: underline;
    text-underline-offset: 20px;
  }
`
export const Icons = styled.div`
  margin-bottom: 19px;
`
export const IconLink = styled.a`
  color: black;
  font-size: 20px;
  padding: 10px;
  &:hover {
    color: #b00964;
  }
`
export const Subscribe = styled.button`
  font-family: cursive;
  border: 1px solid black;
  padding: 10px;
  background-color: white;
  &:hover {
    background-color: #b00964;
    color: white;
    border-color: white;
  }
`
