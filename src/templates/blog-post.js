import * as React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { BlogPosts } from "../styles/blog-post"

const BlogPost = ({ data }) => {
  const post = data.markdownRemark
  return (
    <Layout>
      <BlogPosts>
        <h1>{post.frontmatter.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </BlogPosts>
    </Layout>
  )
}

export const Head = () => <Seo title="Blog Post" />

export default BlogPost

export const query = graphql`
  query ($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      frontmatter {
        title
      }
    }
  }
`
