import { Link } from "gatsby"
import styled from "styled-components"
import grayFloral from "../images/gray-floral.png"

export const FloweredName = styled.div`
  display: flex;
  margin-top: 5rem;
  padding: 5px;
  justify-content: center;
  height: 60px;
`
export const Name = styled.span`
  font-family: cursive;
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
  margin-top: -1rem;
  padding: 0 400px;
  margin-bottom: 60px;
  p {
    width: 55%;
    line-height: 1.3rem;
  }
`
export const H1 = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`
export const GetInspired = styled(Link)`
  font-family: cursive;
  font-size: 1rem;
  text-decoration: none;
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
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  img {
    padding-left: 20px;
  }
`
export const DesignedSection = styled.section`
  background-image: url(${grayFloral});
  margin: -8px;
  margin-top: -100px;
`
export const Network = styled.div`
  padding-top: 130px;
  padding-bottom: 60px;
  padding-left: 130px;
  padding-right: 150px;
  display: flex;
  justify-content: space-between;
`
export const NetworkH1 = styled.p`
  font-size: 2.5rem;
  width: 40%;
  padding-left: 200px;
  span {
    color: #b00964;
  }
`
export const NetworkIcons = styled.div`
  display: flex;
  padding-top: 50px;
  padding-right: 130px;
`
export const NetworkSpan = styled.span`
  display: flex;
  flex-direction: column;
  font-size: 2.8rem;
  padding-right: 20px;
  color: #b00964;
  p {
    font-size: 1.2rem;
    color: black;
  }
`
export const BlogsH1 = styled.p`
  font-size: 2.5rem;
  font-weight: 600;
  margin-top: 100px;
  text-align: center;
  span {
    color: #b00964;
  }
`
export const BlogPreview = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
`
