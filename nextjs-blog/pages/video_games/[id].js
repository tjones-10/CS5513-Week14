// Import the shared Layout component for page structure
import Layout from '../../components/layout';
// Import helper functions to fetch post IDs for dynamic routing and post data for rendering
import { getAllPostIds, getPostData } from '../../lib/data';
// Import the Head component from Next.js to modify document metadata
import Head from 'next/head';
// Import Date component to format and display publication date
import Date from '../../components/date';
import Rating from '../../components/rating';
// Import modular CSS utility styles
import utilStyles from '../../styles/utils.module.css';

// URL from REST endpoint
const dataURL = 'https://dev-cs-55-13-word-press-site-taylor-jones.pantheonsite.io/wp-json/wp/v2/video_game'; // Set the endpoint that provides the latest post.

// Fetch the CMS entry for this route; params.id contains the item's slug.
export async function getStaticProps({ params }) {
  // Fetch post data for the given id parameter
  const postData = await getPostData(params.id, dataURL);

  return {
    props: {
      postData,
    },
    // Regenerate this cached review after it has been stale for 60 seconds.
    revalidate: 60,
  };
}

// Return a list of possible dynamic route paths to pre-render
export async function getStaticPaths() {
  // Get the slugs that Next.js should pre-render as review paths.
  const paths = await getAllPostIds(dataURL);
  return {
    paths,
    // Any paths not returned by getStaticPaths will result in a 404 page
    fallback: false,
  };
}

// Render the game's developer, publication date, rating, summary, and review.
export default function Post({ postData }) {
  return (
      <Layout>
        <Head>
          <title>{postData.title.rendered}</title>
        </Head>
        <article>
          <h1 className={utilStyles.headingXl}>{postData.title.rendered}</h1>
          <h2 className={utilStyles.headingMd}>{postData.acf.developer}</h2>
          <div className={utilStyles.lightText}>
            <Date dateString={postData.date} />
          </div>
          <Rating rating={postData.acf.rating} />
          <h2 className={utilStyles.headingMd}>Summary</h2>
          {/* CMS summary and review fields contain HTML markup. */}
          <div
            className={utilStyles.listLeft}
            dangerouslySetInnerHTML={{ __html: postData.acf.summary }}
          />
          <h2 className={utilStyles.headingMd}>Review</h2>
          <div
            className={utilStyles.listLeft}
            dangerouslySetInnerHTML={{ __html: postData.acf.review }}
          />
        </article>
      </Layout>
  );
}