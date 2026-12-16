import { Image, TriangleAlert } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAdminFeedbackList } from '@/hooks/useAdmin';
import type { AdminFeedbackListItem } from '@/types/support';
import { extractErrorMessage } from '@/utils/error';

import { formatDateTime } from '../model/adminDisplay';
import {
  ADMIN_PAGE_SIZE,
  useListSearchParams,
} from '../model/useListSearchParams';
import {
  FilterBar,
  FilterDate,
  FilterSearch,
  FilterSelect,
} from '../shared/AdminFilters/AdminFilters';
import { AdminPageHeader } from '../shared/AdminPageHeader/AdminPageHeader';
import {
  AdminTable,
  type AdminTableColumn,
} from '../shared/AdminTable/AdminTable';
import {
  FEEDBACK_STATUS,
  FEEDBACK_STATUSES,
  formatAuthorLine,
} from './model/feedbackDisplay';
import { AUTHOR_FILTERS, FILTER_KEYS, toListParams } from './model/listParams';

import styles from './AdminFeedback.module.css';

const COLUMNS: AdminTableColumn<AdminFeedbackListItem>[] = [
  {
    key: 'reference',
    header: 'Reference',
    width: '15%',
    render: (item) => (
      <span className={styles.reference}>{item.reference}</span>
    ),
  },
  {
    key: 'date',
    header: 'Date',
    width: '13%',
    render: (item) => (
      <span className={styles.muted}>{formatDateTime(item.createdAt)}</span>
    ),
  },
  {
    key: 'from',
    header: 'From',
    width: '22%',
    render: (item) => (
      <div className={styles.stack}>
        <span className={styles.email}>{item.email}</span>
        <span className={styles.muted}>{formatAuthorLine(item.author)}</span>
      </div>
    ),
  },
  {
    key: 'message',
    header: 'Message',
    width: '23%',
    render: (item) => (
      <span className={styles.preview}>{item.messagePreview}</span>
    ),
  },
  {
    key: 'photos',
    header: 'Photos',
    width: '8%',
    render: (item) =>
      item.attachmentsCount > 0 ? (
        <span className={styles.photos}>
          <Image size={16} aria-hidden='true' />
          {item.attachmentsCount}
        </span>
      ) : null,
  },
  {
    key: 'status',
    header: 'Status',
    width: '19%',
    render: (item) => (
      <div className={styles.status}>
        <StatusBadge tone={FEEDBACK_STATUS[item.status].tone}>
          {FEEDBACK_STATUS[item.status].label}
        </StatusBadge>
        {item.notificationStatus === 'FAILED' ? (
          <span
            className={styles.warning}
            role='img'
            aria-label='Email notification failed'
            title='Email notification failed'
          >
            <TriangleAlert size={16} aria-hidden='true' />
          </span>
        ) : null}
      </div>
    ),
  },
];

const AdminFeedback = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const {
    filters,
    page,
    apiPage,
    setFilter,
    setPage,
    clearFilters,
    hasFilters,
  } = useListSearchParams(FILTER_KEYS);

  const listQuery = useAdminFeedbackList(
    toListParams(filters, apiPage, ADMIN_PAGE_SIZE),
  );
  const data = listQuery.data;

  return (
    <>
      <AdminPageHeader title='Feedback' />

      <FilterBar hasFilters={hasFilters} onClear={clearFilters}>
        <FilterSelect
          label='Status'
          value={filters.status}
          onChange={(value) => setFilter('status', value)}
          options={FEEDBACK_STATUSES.map((value) => ({
            value,
            label: FEEDBACK_STATUS[value].label,
          }))}
        />
        <FilterSelect
          label='From whom'
          value={filters.author}
          onChange={(value) => setFilter('author', value)}
          options={Object.entries(AUTHOR_FILTERS).map(([value, label]) => ({
            value,
            label,
          }))}
        />
        <FilterSelect
          label='Photos'
          value={filters.photos}
          onChange={(value) => setFilter('photos', value)}
          options={[{ value: 'true', label: 'With photos' }]}
        />
        <FilterDate
          label='From'
          value={filters.from}
          max={filters.to || undefined}
          onChange={(value) => setFilter('from', value)}
        />
        <FilterDate
          label='To'
          value={filters.to}
          min={filters.from || undefined}
          onChange={(value) => setFilter('to', value)}
        />
        <FilterSearch
          label='Search'
          value={filters.q}
          placeholder='Email, reference or text'
          onChange={(value) => setFilter('q', value)}
        />
        <FilterSelect
          label='Sort'
          value={filters.sort}
          allLabel='Newest first'
          onChange={(value) => setFilter('sort', value)}
          options={[{ value: 'oldest', label: 'Oldest first' }]}
        />
      </FilterBar>

      <AdminTable
        columns={COLUMNS}
        rows={data?.content ?? []}
        getRowKey={(item) => item.id}
        // The card returns to the list with the same filters.
        onRowClick={(item) =>
          navigate(`/admin/feedback/${item.id}`, {
            state: { listSearch: search },
          })
        }
        isLoading={listQuery.isLoading}
        isFetching={listQuery.isFetching}
        error={
          listQuery.isError
            ? extractErrorMessage(listQuery.error, 'Could not load messages.')
            : undefined
        }
        emptyTitle={
          hasFilters ? 'Nothing matches the filters' : 'No messages yet'
        }
        page={page}
        totalPages={data?.totalPages ?? 0}
        totalElements={data?.totalElements ?? 0}
        onPageChange={setPage}
      />
    </>
  );
};

export default AdminFeedback;
