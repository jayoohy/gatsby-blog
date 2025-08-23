import { Link } from "gatsby"
import styled from "styled-components"

export const CardContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 2rem;
  max-width: 1200px;
  margin: 3rem auto;
  padding: 0 1rem;
`

export const Card = styled(Link)`
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 320px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-decoration: none;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
  }
`

export const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`

export const CardContent = styled.div`
  padding: 1rem;
  text-align: center;
`

export const CardTitle = styled.h4`
  font-size: 1.4rem;
  margin: 0.5rem 0;
  color: #333;
`

export const CardDate = styled.p`
  font-size: 0.9rem;
  color: #777;
  margin: 0;
`
