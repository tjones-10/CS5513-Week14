// Load Bootstrap and global styles once so they apply throughout the site.
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/global.css';

// Wrap each page with the shared application-level styles.
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
