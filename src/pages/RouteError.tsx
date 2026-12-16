import { Link, useLocation } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { getSupportPath } from '@/utils/supportPath';

import styles from './NotFound.module.css';

// Shown instead of the whole app when a route fails to render or to load.
const RouteError = () => {
  const { pathname, search } = useLocation();

  return (
    <div className='container'>
      <div className={styles.box}>
        <h1 className={styles.title}>Something went wrong on this page.</h1>
        <div className={styles.button}>
          <Button type='button' onClick={() => window.location.reload()}>
            Reload the page
          </Button>
        </div>
        <Link to={getSupportPath(`${pathname}${search}`)}>
          Report a problem
        </Link>
      </div>
    </div>
  );
};

export { RouteError };
