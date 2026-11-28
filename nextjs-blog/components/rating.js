import utilStyles from '../styles/utils.module.css';

// Show one visible star per rating point and provide the score to screen readers.
export default function Rating({ rating }) {
  return (
    <p className={utilStyles.headingMd}>
      <span className="visually-hidden">Rating: {rating} out of 5</span>
      <span aria-hidden="true">{'★'.repeat(rating)}</span>
    </p>
  );
}
