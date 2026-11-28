// Import the Head component from Next.js to modify document metadata (e.g., page title and tags)
import Head from 'next/head';
// Import the Link component to enable client-side, preloaded navigation between pages
import Link from 'next/link';
// Import the shared Layout component and siteTitle constant to maintain consistent page structure
import Layout, {siteTitle} from '../components/layout';
// Import modular CSS styles scoped to this utility styling module
import utilStyles from '../styles/utils.module.css';
// Import the getSortedPostsData function from the data module
import {getSortedPostsData} from '../lib/data';
// Import the Date component to display formatted dates
import Date from '../components/date';

// These parallel arrays map each CMS endpoint to its heading and review route.
const dataURLs = [
    'https://dev-cs-55-13-word-press-site-taylor-jones.pantheonsite.io/wp-json/wp/v2/book',
    'https://dev-cs-55-13-word-press-site-taylor-jones.pantheonsite.io/wp-json/wp/v2/movie',
    'https://dev-cs-55-13-word-press-site-taylor-jones.pantheonsite.io/wp-json/wp/v2/video_game'
];
const collectionNames = ['Books', 'Movies', 'Video Games'];
const collectionPaths = ['books', 'movies', 'video_games'];

// Export the getStaticProps function to fetch data at build time
export async function getStaticProps() {
    // Fetch and sort posts from all three WordPress endpoints
    const allPostsData = await Promise.all(
        dataURLs.map(dataURL => getSortedPostsData(dataURL))
    );
    return {
        props: {
            allPostsData,
        },
        // Regenerate cached homepage data after it has been stale for 60 seconds.
        revalidate: 60,
    };
}

// Default export function defining the Home page component rendered at the root route ('/')
// Wrap the page content in the common Layout component, passing the 'home' boolean prop to render home-specific header styling
export default function Home({allPostsData}) {
    return (<Layout home>
            {/* Inject the page title into the HTML <head> element */}
            <Head>
                <title>{siteTitle}</title>
            </Head>
            <section className={utilStyles.headingMd}>
                <p>
                    Hello! I am a student for SRJC's Full Stack Web Development program.
                    I have a background in electrical engineering and environmental science.
                    I hope to earn this degree to expand my job prospects and get better at programming.
                </p>
                <p>
                    This website was created while trying to learn{' '}
                    <a href="https://nextjs.org/learn">Next.js</a>!
                </p>
            </section>

            <section
                className={`row row-cols-1 row-cols-md-3 g-4 ${utilStyles.headingMd} ${utilStyles.padding1px}`}
            >
                {allPostsData.map((posts, index) => (
                    <div className="col" key={dataURLs[index]}>
                        <h2 className={utilStyles.headingLg}>{collectionNames[index]}</h2>
                        <ul className={utilStyles.list}>
                            {posts.map(({slug, date, title}) => (
                                <li className={utilStyles.listItem} key={`${dataURLs[index]}-${slug}`}>
                                    <Link href={`/${collectionPaths[index]}/${slug}`}>{title}</Link>
                                    <br />
                                    <small className={utilStyles.lighterText}>
                                        <Date dateString={date} />
                                    </small>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>
        </Layout>
    );
}