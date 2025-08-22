import * as React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import flower from "../images/flower.png"
import pic1 from "../images/pic1.jpg"
import pic2 from "../images/pic2.jpg"
import pic3 from "../images/pic3.jpg"
import {
  BlogLink,
  BlogTitle,
  FloweredName,
  GetInspired,
  Name,
  PictureSection,
  Welcome,
  WelcomedP,
} from "../styles/index.jsx"

const IndexPage = ({ data }) => {
  console.log(data)
  return (
    <Layout>
      <Seo title="Home" />
      <FloweredName>
        <img src={flower} height={50} />
        <Name>I'M JOY!</Name>
      </FloweredName>
      <WelcomedP>
        <Welcome>Welcome to My Journey of Discovery and Growth</Welcome>
        <p>
          A frontend developer passionate about exploring the world, embracing
          technology, enhancing personal growth, and getting closer to God.
        </p>
        <GetInspired>Get Inspired</GetInspired>
      </WelcomedP>
      <PictureSection>
        <img height={350} src={pic1} /> <img height={450} src={pic2} />{" "}
        <img height={350} src={pic3} />
      </PictureSection>
      <div>
        <h1>Building a GatsbyJS Blog</h1>
        <h4>{data.allMarkdownRemark.totalCount} Posts</h4>
        {data.allMarkdownRemark.edges.map(({ node }) => (
          <div key={node.id}>
            <BlogLink to={node.fields.slug}>
              <BlogTitle>
                {node.frontmatter.title} - {node.frontmatter.date}
              </BlogTitle>
            </BlogLink>
            <p>{node.excerpt}</p>
          </div>
        ))}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query MyQuery {
    allMarkdownRemark(sort: { frontmatter: { date: ASC } }) {
      totalCount
      edges {
        node {
          id
          frontmatter {
            description
            title
            date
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
