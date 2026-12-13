import styles from './CardRelatedLeadSkeleton.module.css';

// Same layout as CardRelatedLead: full-width photo, category and read time,
// title, description, and the date / "Read more" footer.
const CardRelatedLeadSkeleton = () => {
  return (
    <div className={styles.leadCardSkeleton}>
      <div className={styles.imageSkeleton} />
      <div className={styles.contentSkeleton}>
        <div className={styles.metaSkeleton}>
          <div className={styles.categorySkeleton} />
          <div className={styles.readTimeSkeleton} />
        </div>
        <div className={styles.titleSkeleton} />
        <div className={styles.titleSkeletonShort} />
        <div className={styles.descriptionSkeleton} />
        <div className={styles.descriptionSkeleton} />
        <div className={styles.descriptionSkeleton} />
        <div className={styles.descriptionSkeletonShort} />
        <div className={styles.footerSkeleton}>
          <div className={styles.dateSkeleton} />
          <div className={styles.readMoreSkeleton} />
        </div>
      </div>
    </div>
  );
};

export { CardRelatedLeadSkeleton };
