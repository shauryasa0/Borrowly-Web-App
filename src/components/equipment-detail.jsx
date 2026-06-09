import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { getDatabase, ref, set, push, onValue } from 'firebase/database';
import ConditionHistorySection from './detail/condition-history-section';
import ConditionReportForm from './detail/condition-report-form';
import EquipmentDetailCard from './detail/equipment-detail-card';
import { CONDITION_LABELS } from './detail/condition-options';
import { formatDateTime } from '../utils/date-formatters';
import { fetchEquipmentById } from '../data/firebase-service';

export default function EquipmentDetail(props) {
  const params = useParams();
  const itemId = params.id;
  const [firebaseItem, setFirebaseItem] = useState(null);
  const item = props.items.find((currentItem) => {
    return String(currentItem.id) === itemId;
  }) || firebaseItem;
  const hasItem = Boolean(item);

  const [markState, setMarkState] = useState({
    itemId: null,
    status: 'idle',
    error: null,
  });
  const [conditionReports, setConditionReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [reportsError, setReportsError] = useState(null);
  const [reporterName, setReporterName] = useState('');
  const [conditionCategory, setConditionCategory] = useState('working');
  const [conditionNote, setConditionNote] = useState('');
  const [conditionSubmitStatus, setConditionSubmitStatus] = useState('idle');

  useEffect(() => {
    if (!hasItem) {
      return undefined;
    }

    const db = getDatabase();
    const reportsRef = ref(db, 'conditionReports/' + itemId);
    const unsubscribe = onValue(
      reportsRef,
      (snapshot) => {
        const data = snapshot.val();
        const reportsArray = data
          ? Object.keys(data).map((key) => {
              return { id: key, ...data[key] };
            })
          : [];

        reportsArray.sort((a, b) => {
          return new Date(b.submittedAt) - new Date(a.submittedAt);
        });

        setConditionReports(reportsArray);
        setReportsError(null);
        setReportsLoading(false);
      },
      (error) => {
        setReportsError(error.message);
        setReportsLoading(false);
      }
    );

    return unsubscribe;
  }, [hasItem, itemId]);

  if (!item) {
    return <Navigate to="/" />;
  }

  const currentMarkStatus = markState.itemId === item.id ? markState.status : 'idle';
  const currentMarkError = markState.itemId === item.id ? markState.error : null;
  const conditionHistory = item.conditionHistory
    ? item.conditionHistory.map((entry) => {
        return {
          ...entry,
          id: `seed-${item.id}-${entry.date}-${entry.note}`,
        };
      })
    : [];
  const reportHistory = conditionReports.map((report) => {
    const conditionLabel = CONDITION_LABELS[report.conditionCategory] || report.conditionCategory;
    const reporter = report.reporterName ? ` Reported by ${report.reporterName}.` : '';

    return {
      id: report.id,
      date: formatDateTime(report.submittedAt),
      note: `${conditionLabel}: ${report.note}${reporter}`,
    };
  });
  const combinedConditionHistory = [...reportHistory, ...conditionHistory];
  const trimmedNote = conditionNote.trim();

  const handleMarkReturned = () => {
    setMarkState({
      itemId: item.id,
      status: 'submitting',
      error: null,
    });

    const db = getDatabase();
    set(ref(db, 'equipmentStatus/' + item.id), 'returned')
      .then(() => {
        setMarkState({
          itemId: item.id,
          status: 'success',
          error: null,
        });
      })
      .catch(() => {
        setMarkState({
          itemId: item.id,
          status: 'idle',
          error: 'Could not save status. Please try again.',
        });
      });
  };

  const handleReporterChange = (event) => {
    setReporterName(event.target.value);
  };

  const handleConditionCategoryChange = (newCategory) => {
    setConditionCategory(newCategory);
    setConditionSubmitStatus('idle');
  };

  const handleConditionNoteChange = (event) => {
    setConditionNote(event.target.value);
    setConditionSubmitStatus('idle');
  };

  const handleConditionSubmit = (event) => {
    event.preventDefault();

    if (!trimmedNote) {
      setConditionSubmitStatus('missing-note');
      return;
    }

    setConditionSubmitStatus('submitting');

    const db = getDatabase();
    const reportsRef = ref(db, 'conditionReports/' + item.id);
    push(reportsRef, {
      conditionCategory,
      itemName: item.name,
      note: trimmedNote,
      reporterName: reporterName.trim(),
      submittedAt: new Date().toISOString(),
    })
      .then(() => {
        setReporterName('');
        setConditionCategory('working');
        setConditionNote('');
        setConditionSubmitStatus('success');
      })
      .catch(() => {
        setConditionSubmitStatus('error');
      });
  };

  const handleImageError = (event) => {
    event.target.src = '/img/placeholder.jpg';
  };

  return (
    <div className="detail-container">
      <Link to="/" className="back-class">
        ← Back
      </Link>

      <article className="equipment-record">
        {props.statusesError && (
          <div className="alert alert-warning" role="alert">
            Equipment status updates could not load. This page is showing the starter status for this item.
          </div>
        )}

        <EquipmentDetailCard
          item={item}
          status={item.status}
          markStatus={currentMarkStatus}
          markError={currentMarkError}
          onImageError={handleImageError}
          onMarkReturned={handleMarkReturned}
        />

        <ConditionHistorySection
          historyEntries={combinedConditionHistory}
          reportsLoading={reportsLoading}
          reportsError={reportsError}
        />

        <ConditionReportForm
          reporterName={reporterName}
          conditionCategory={conditionCategory}
          conditionNote={conditionNote}
          submitStatus={conditionSubmitStatus}
          onReporterChange={handleReporterChange}
          onCategoryChange={handleConditionCategoryChange}
          onNoteChange={handleConditionNoteChange}
          onSubmit={handleConditionSubmit}
        />
      </article>
    </div>
  );
}
