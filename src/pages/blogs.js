import * as React from "react"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

import Layout from "../components/layout"
import Seo from "../components/seo"
import {
  Card,
  CardContainer,
  CardImage,
  CardContent,
  CardDate,
  CardTitle,
} from "../styles/blogs"
import { BlogsH1 } from "../styles"

const BlogPage = ({ data }) => {
  return (
    <Layout>
      <BlogsH1 style={{ marginTop: "20px" }}>
        <span>Blogs</span>{" "}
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
    </Layout>
  )
}

export const query = graphql`
  query MyQuery {
    allMarkdownRemark {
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

export const Head = () => <Seo title="Home" />

export default BlogPage
