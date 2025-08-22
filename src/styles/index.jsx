import { Link } from "gatsby"
import styled from "styled-components"

export const BlogLink = styled(Link)`
  text-decoration: none;
`
export const BlogTitle = styled.h3`
  margin-bottom: 20px;
  color: blue;
`
export const FloweredName = styled.div`
  display: flex;
  padding: 5px;
  justify-content: center;
  height: 60px;
`
export const Name = styled.span`
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  margin-top: 10px;
  padding-left: 10px;
`
export const WelcomedP = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1rem 6rem;
`
export const Welcome = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`
export const GetInspired = styled.button`
  font-family: cursive;
  font-size: 1rem;
  border: 1px solid white;
  padding: 15px;
  margin: 1rem 0;
  background-color: #b00964;
  color: white;
  &:hover {
    opacity: 0.85;
  }
`
export const PictureSection = styled.section`
  background-image: url("https://www.transparenttextures.com/patterns/inspiration-geometry.png");
  margin: 0 -300px;
  padding: 0 300px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
