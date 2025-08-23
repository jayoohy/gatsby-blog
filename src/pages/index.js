import * as React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faInstagram,
  faTiktok,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons"
import flower from "../images/flower.png"
import pic1 from "../images/pic1.jpg"
import pic2 from "../images/pic2.jpg"
import pic3 from "../images/pic3.jpg"
import {
  BlogPreview,
  BlogsH1,
  DesignedSection,
  FloweredName,
  GetInspired,
  H1,
  Name,
  Network,
  NetworkH1,
  NetworkIcons,
  NetworkSpan,
  PictureSection,
  SeeAllBlogs,
  WelcomedP,
} from "../styles/index.jsx"
import {
  Card,
  CardContainer,
  CardContent,
  CardDate,
  CardTitle,
} from "../styles/blogs.jsx"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const IndexPage = ({ data }) => {
  return (
    <Layout>
      <Seo title="Home" />
      <FloweredName>
        <img src={flower} height={50} />
        <Name>I'M JOY!</Name>
      </FloweredName>
      <WelcomedP>
        <H1>Welcome to My Journey of Discovery and Growth</H1>
        <p>
          A frontend developer passionate about exploring the world, embracing
          technology, enhancing personal growth, and getting closer to God.
        </p>
        <GetInspired to="/">Get Inspired</GetInspired>
      </WelcomedP>
      <PictureSection>
        <img height={350} src={pic1} /> <img height={450} src={pic2} />{" "}
        <img height={350} src={pic3} />
      </PictureSection>
      <DesignedSection>
        <Network>
          <NetworkH1>
            Hoping to get over 30K people in my <span>Network</span>
          </NetworkH1>
          <NetworkIcons>
            <NetworkSpan>
              <FontAwesomeIcon icon={faInstagram} />
              <p>12K+</p>
            </NetworkSpan>
            <NetworkSpan>
              <FontAwesomeIcon icon={faTiktok} />
              <p>08k+</p>
            </NetworkSpan>
            <NetworkSpan>
              <FontAwesomeIcon icon={faLinkedin} />
              <p>13k+</p>
            </NetworkSpan>
            <NetworkSpan>
              <FontAwesomeIcon icon={faGithub} />
              <p>09k+</p>
            </NetworkSpan>
          </NetworkIcons>
        </Network>
      </DesignedSection>
      <BlogPreview>
        <BlogsH1>
          Latest <span>Blogs</span>{" "}
        </BlogsH1>
        <CardContainer>
          {data.allMarkdownRemark.edges.map(({ node }) => (
            <Card to={node.fields.slug} key={node.id}>
              <GatsbyImage
                image={getImage(node.frontmatter.image)}
                alt={node.frontmatter.title}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              <CardContent>
                <CardTitle>{node.frontmatter.title}</CardTitle>
                <CardDate>{node.frontmatter.date}</CardDate>
              </CardContent>
            </Card>
          ))}
        </CardContainer>
        <GetInspired to="/blogs">See All Blogs</GetInspired>
      </BlogPreview>
    </Layout>
  )
}

export const query = graphql`
  query MyQuery {
    allMarkdownRemark(limit: 3) {
      totalCount
      edges {
        node {
          id
          frontmatter {
            description
            title
            date
            image {
              childImageSharp {
                gatsbyImageData(width: 400, placeholder: BLURRED)
              }
            }
          }
          fields {
            slug
          }
          excerpt
          html
        }
      }
    }
  }
`
/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = () => <Seo title="Home" />

export default IndexPage
